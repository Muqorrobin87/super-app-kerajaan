export interface CaptionChunk {
  text: string;
  startFrame: number;
  endFrame: number;
}

export const SUBTITLE_CHUNKS: CaptionChunk[] = [
  // Scene 1 (0 - 180)
  { text: 'Kalau kamu bantu', startFrame: 0, endFrame: 32 },
  { text: 'satu warga ngurus surat', startFrame: 33, endFrame: 72 },
  { text: 'tanpa antre, selamat,', startFrame: 73, endFrame: 112 },
  { text: 'kamu resmi jadi', startFrame: 113, endFrame: 145 },
  { text: 'pejabat paling peduli.', startFrame: 146, endFrame: 180 },

  // Scene 2 (180 - 390)
  { text: 'Tapi lama-lama capek juga', startFrame: 181, endFrame: 225 },
  { text: 'ngurusin manual.', startFrame: 226, endFrame: 258 },
  { text: 'Jadi kamu bikin', startFrame: 259, endFrame: 290 },
  { text: 'proyek digitalisasi kerajaan.', startFrame: 291, endFrame: 332 },
  { text: 'Anggarannya lima puluh triliun', startFrame: 333, endFrame: 365 },
  { text: 'dari pajak rakyat.', startFrame: 366, endFrame: 390 },

  // Scene 3 (390 - 630)
  { text: 'Biar kelihatan adil,', startFrame: 391, endFrame: 428 },
  { text: 'kamu buka lelang proyek.', startFrame: 429, endFrame: 470 },
  { text: 'Tapi syarat teknisnya', startFrame: 471, endFrame: 508 },
  { text: 'kamu atur biar', startFrame: 509, endFrame: 540 },
  { text: 'yang menang cuma', startFrame: 541, endFrame: 572 },
  { text: 'perusahaan milik keponakan', startFrame: 573, endFrame: 604 },
  { text: 'dan antek-antekmu.', startFrame: 605, endFrame: 630 },

  // Scene 4 (630 - 870)
  { text: 'Antekmu malas ngoding,', startFrame: 631, endFrame: 672 },
  { text: 'jadi proyeknya dilempar', startFrame: 673, endFrame: 715 },
  { text: 'ke sub-kontraktor,', startFrame: 716, endFrame: 752 },
  { text: 'dilempar lagi,', startFrame: 753, endFrame: 785 },
  { text: 'sampai akhirnya dikerjain', startFrame: 786, endFrame: 828 },
  { text: 'anak magang bergaji UMR.', startFrame: 829, endFrame: 870 },

  // Scene 5 (870 - 1140)
  { text: 'Biar anggarannya terserap maksimal,', startFrame: 871, endFrame: 915 },
  { text: 'kamu sekalian pengadaan', startFrame: 916, endFrame: 952 },
  { text: 'laptop sembilan puluh juta', startFrame: 953, endFrame: 992 },
  { text: 'buat admin,', startFrame: 993, endFrame: 1020 },
  { text: 'kursi pijat,', startFrame: 1021, endFrame: 1048 },
  { text: 'sampai tumbler berlogo', startFrame: 1049, endFrame: 1086 },
  { text: 'yang harganya kamu naikin', startFrame: 1087, endFrame: 1116 },
  { text: 'sepuluh kali lipat.', startFrame: 1117, endFrame: 1140 },

  // Scene 6 (1140 - 1380)
  { text: 'Pas hari peluncuran,', startFrame: 1141, endFrame: 1180 },
  { text: 'kamu bikin pesta', startFrame: 1181, endFrame: 1216 },
  { text: 'di hotel bintang lima.', startFrame: 1217, endFrame: 1256 },
  { text: 'Tapi begitu dipakai', startFrame: 1257, endFrame: 1294 },
  { text: 'sepuluh warga bersamaan,', startFrame: 1295, endFrame: 1338 },
  { text: 'aplikasinya langsung tumbang.', startFrame: 1339, endFrame: 1380 },

  // Scene 7 (1380 - 1620)
  { text: 'Bukannya minta maaf,', startFrame: 1381, endFrame: 1418 },
  { text: 'kamu malah bilang', startFrame: 1419, endFrame: 1454 },
  { text: 'sistemnya diserang peretas asing,', startFrame: 1455, endFrame: 1505 },
  { text: 'lalu minta anggaran', startFrame: 1506, endFrame: 1542 },
  { text: 'pemeliharaan baru sebesar', startFrame: 1543, endFrame: 1582 },
  { text: 'lima belas triliun.', startFrame: 1583, endFrame: 1620 },

  // Scene 8 (1620 - 1800)
  { text: 'Selamat, kamu resmi jadi', startFrame: 1621, endFrame: 1662 },
  { text: 'raja teknologi paling visioner', startFrame: 1663, endFrame: 1708 },
  { text: 'di muka bumi.', startFrame: 1709, endFrame: 1742 },
  { text: 'Selanjutnya mau digitalisasi', startFrame: 1743, endFrame: 1776 },
  { text: 'apa lagi?', startFrame: 1777, endFrame: 1800 },
];
