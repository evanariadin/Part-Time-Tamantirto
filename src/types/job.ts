export type TipeShift = "Weekday Sore/Malam" | "Weekend Only" | "Fleksibel Kuliah";

export interface Job {
  id: string;
  nama_usaha: string;
  posisi: string;
  lokasi_patokan: string;
  tipe_shift: TipeShift;
  jam_kerja: string;
  kisaran_gaji: string;
  syarat_utama: string;
  nomor_wa: string;
}
