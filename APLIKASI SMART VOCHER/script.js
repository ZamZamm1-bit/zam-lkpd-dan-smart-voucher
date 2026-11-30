// ==========================================
// 1. INPUT DATA TRANSAKSI (TANPA FUNCTION)
// ==========================================
const inputNama = prompt("Masukkan Nama Pelanggan:", "  ") ?? "";
const inputKelas = prompt("Masukkan Kelas Pelanggan:", "") ?? "";
const nomorUrut = prompt("Masukkan Nomor Urut Transaksi (contoh: 001):", "001") ?? "001";
const inputJenisVoucher = prompt(
    "Pilih Jenis Voucher (1 Jam / 3 Jam / 1 Hari / 7 Hari / 30 Hari):",
    ""
) ?? "";
const hargaVoucher = Number(prompt("Masukkan Harga Voucher (angka saja, contoh: 10000):", "10000"));
const jumlahVoucher = Number(prompt("Masukkan Jumlah Voucher yang Dibeli:", "3"));
const uangPembayaran = Number(prompt("Masukkan Uang Pembayaran:", "50000"));

// ==========================================
// 2. MANIPULASI & PENGGABUNGAN STRING
// ==========================================
const namaBersih = inputNama.trim();
const namaKapital = namaBersih.toUpperCase();
const panjangNama = namaBersih.length;
const voucherHurufKecil = inputJenisVoucher.trim().toLowerCase();

const kodeTransaksi = "SV-" + nomorUrut.trim();
const inisialNama = namaKapital.slice(0, 2);
const kodeLengkap = kodeTransaksi + "-" + inisialNama + "-" + inputKelas.trim().replace(/\s+/g, "");

// ==========================================
// 3. PERHITUNGAN ARITMATIKA
// ==========================================
const biayaAdmin = 1000;
const subtotal = hargaVoucher * jumlahVoucher;
const diskon = 0.05 * subtotal;
const totalPembayaran = subtotal - diskon + biayaAdmin;
const uangKembalian = uangPembayaran - totalPembayaran;

const rataRataHargaProduk = (2000 + 5000 + 10000 + 25000 + 75000) / 5;

// ==========================================
// 4. CEK TIPE DATA (typeof)
// ==========================================
const tipeHarga = typeof hargaVoucher;
const tipeJumlah = typeof jumlahVoucher;
const tipeNama = typeof namaKapital;

// ==========================================
// 5. OUTPUT KE CONSOLE (CONSOLE.LOG)
// ==========================================
const laporanConsole = `
=========================================
      LAPORAN TRANSAKSI SMART VOUCHER
=========================================
Nama pelanggan     : ${namaKapital} (${panjangNama} karakter)
Kelas              : ${inputKelas.trim()}
Kode transaksi     : ${kodeTransaksi}
Voucher            : ${voucherHurufKecil}
Harga voucher      : Rp${hargaVoucher.toLocaleString("id-ID")}
Jumlah             : ${jumlahVoucher}
-----------------------------------------
Subtotal           : Rp${subtotal.toLocaleString("id-ID")}
Diskon 5%          : Rp${diskon.toLocaleString("id-ID")}
Biaya administrasi : Rp${biayaAdmin.toLocaleString("id-ID")}
Total pembayaran   : Rp${totalPembayaran.toLocaleString("id-ID")}
Uang pembayaran    : Rp${uangPembayaran.toLocaleString("id-ID")}
Uang kembalian     : Rp${uangKembalian.toLocaleString("id-ID")}
-----------------------------------------
[Debug & Misi Tambahan]
- Kode lengkap (Lvl 2)         : ${kodeLengkap}
- Tipe data hargaVoucher       : ${tipeHarga}
- Tipe data jumlahVoucher      : ${tipeJumlah}
- Tipe data namaKapital        : ${tipeNama}
- Rata-rata harga semua produk : Rp${rataRataHargaProduk.toLocaleString("id-ID")}
=========================================
`;

console.log(laporanConsole);

// ==========================================
// 6. OUTPUT KE HALAMAN HTML (DOM)
// ==========================================
document.getElementById("output-struk").innerHTML = `
    <div class="baris"><span>Nama pelanggan</span><strong>${namaKapital}</strong></div>
    <div class="baris"><span>Kelas</span><span>${inputKelas.trim()}</span></div>
    <div class="baris"><span>Kode transaksi</span><strong>${kodeTransaksi}</strong></div>
    <div class="baris"><span>Voucher</span><span>${voucherHurufKecil}</span></div>
    <div class="baris"><span>Harga voucher</span><span>Rp${hargaVoucher.toLocaleString("id-ID")}</span></div>
    <div class="baris"><span>Jumlah</span><span>${jumlahVoucher}</span></div>

    <div class="baris pemisah"><span>Subtotal</span><span>Rp${subtotal.toLocaleString("id-ID")}</span></div>
    <div class="baris"><span>Diskon 5%</span><span>Rp${diskon.toLocaleString("id-ID")}</span></div>
    <div class="baris"><span>Biaya administrasi</span><span>Rp${biayaAdmin.toLocaleString("id-ID")}</span></div>
    <div class="baris total"><span>Total pembayaran</span><span>Rp${totalPembayaran.toLocaleString("id-ID")}</span></div>
    <div class="baris"><span>Uang pembayaran</span><span>Rp${uangPembayaran.toLocaleString("id-ID")}</span></div>
    <div class="baris kembalian"><span>Uang kembalian</span><span>Rp${uangKembalian.toLocaleString("id-ID")}</span></div>
`;

document.getElementById("output-debug").innerHTML = `
    <p><strong>Kode Lengkap (Lvl 2):</strong> <code>${kodeLengkap}</code></p>
    <p><strong>Jumlah Karakter Nama (setelah trim):</strong> ${panjangNama} karakter</p>
    <p><strong>Tipe Data (typeof):</strong> harga = <code>${tipeHarga}</code>, jumlah = <code>${tipeJumlah}</code>, nama = <code>${tipeNama}</code></p>
    <p><strong>Rata-rata Harga Produk ISP:</strong> Rp${rataRataHargaProduk.toLocaleString("id-ID")}</p>
`;