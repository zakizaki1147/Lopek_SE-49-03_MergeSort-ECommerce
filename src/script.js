/* ============================================================================
 * ANALISIS KOMPLEKSITAS ALGORITMA MERGE SORT (REKURSIF & ITERATIF)
 * Implementasi 100% manual tanpa fungsi sorting bawaan atau library sorting.
 * Pengukuran waktu menggunakan performance.now() khusus pada eksekusi sort.
 * ============================================================================ */

"use strict";

// ----------------------------------------------------------------------------
// 1. IMPLEMENTASI MANUAL MERGE SORT (REKURSIF & ITERATIF)
// ----------------------------------------------------------------------------

/**
 * Fungsi merge untuk menggabungkan dua subarray terurut:
 * arr[left..mid] dan arr[mid+1..right] berdasarkan properti numerik `val`.
 * Menggunakan perbandingan <= (asc) dan >= (desc) sehingga bersifat stabil.
 */
function mergeRanges(arr, aux, left, mid, right, isAscending) {
  for (let k = left; k <= right; k++) {
    aux[k] = arr[k];
  }

  let i = left;
  let j = mid + 1;
  let k = left;

  while (i <= mid && j <= right) {
    const valLeft = aux[i].val;
    const valRight = aux[j].val;

    const takeLeft = isAscending ? valLeft <= valRight : valLeft >= valRight;
    if (takeLeft) {
      arr[k] = aux[i];
      i++;
    } else {
      arr[k] = aux[j];
      j++;
    }
    k++;
  }

  while (i <= mid) {
    arr[k] = aux[i];
    i++;
    k++;
  }

  while (j <= right) {
    arr[k] = aux[j];
    j++;
    k++;
  }
}

/**
 * Merge Sort Rekursif (Top-Down Divide and Conquer)
 */
function mergeSortRecursiveHelper(arr, aux, left, right, isAscending) {
  if (left >= right) {
    return;
  }
  const mid = left + Math.floor((right - left) / 2);
  mergeSortRecursiveHelper(arr, aux, left, mid, isAscending);
  mergeSortRecursiveHelper(arr, aux, mid + 1, right, isAscending);
  mergeRanges(arr, aux, left, mid, right, isAscending);
}

function mergeSortRecursive(arr, isAscending) {
  const n = arr.length;
  if (n <= 1) {
    return arr;
  }
  const aux = new Array(n);
  mergeSortRecursiveHelper(arr, aux, 0, n - 1, isAscending);
  return arr;
}

/**
 * Merge Sort Iteratif (Bottom-Up)
 */
function mergeSortIterative(arr, isAscending) {
  const n = arr.length;
  if (n <= 1) {
    return arr;
  }
  const aux = new Array(n);

  for (let width = 1; width < n; width *= 2) {
    for (let left = 0; left < n - width; left += 2 * width) {
      const mid = left + width - 1;
      const rightCandidate = left + 2 * width - 1;
      const right = rightCandidate < n - 1 ? rightCandidate : n - 1;
      mergeRanges(arr, aux, left, mid, right, isAscending);
    }
  }
  return arr;
}

/**
 * Utilitas manual untuk mengurutkan array angka kecil (daftar ukuran benchmark n)
 * tanpa menggunakan fungsi sorting bawaan JavaScript.
 */
function sortNumbersAscending(nums) {
  const wrapped = new Array(nums.length);
  for (let i = 0; i < nums.length; i++) {
    wrapped[i] = { val: nums[i] };
  }
  mergeSortIterative(wrapped, true);
  const result = new Array(wrapped.length);
  for (let i = 0; i < wrapped.length; i++) {
    result[i] = wrapped[i].val;
  }
  return result;
}

// ----------------------------------------------------------------------------
// 2. STATE APLIKASI & REFERENSI ELEMEN DOM
// ----------------------------------------------------------------------------

const DEFAULT_C_MULTIPLIER = 1.25;

const state = {
  rawRows: [],
  headers: [],
  fileName: "",
  fileExt: "csv", // "csv" atau "xlsx"
  detectedCols: {
    price: null,
    stars: null,
  },
  sortedRows: [],
  benchmarkResults: [],
  cBase: 0, // Rasio dasar T(n_max) / (n_max * log2(n_max)) dalam detik/operasi
  cMultiplier: DEFAULT_C_MULTIPLIER,
  activeSortColHeader: "",
  activeSortType: "price",
  activeSortOrder: "asc",
  currentPage: 1,
  pageSize: 25,
  comparisonChart: null,
  bigOChart: null,
};

const dom = {
  fileInput: document.getElementById("fileInput"),
  dropZone: document.getElementById("dropZone"),
  fileStatus: document.getElementById("fileStatus"),
  fileFormatBadge: document.getElementById("fileFormatBadge"),
  fileNameDisplay: document.getElementById("fileNameDisplay"),
  fileStatsDisplay: document.getElementById("fileStatsDisplay"),
  clearFileBtn: document.getElementById("clearFileBtn"),
  columnDetectionInfo: document.getElementById("columnDetectionInfo"),

  optPriceCard: document.getElementById("optPriceCard"),
  optStarsCard: document.getElementById("optStarsCard"),
  priceColDetected: document.getElementById("priceColDetected"),
  starsColDetected: document.getElementById("starsColDetected"),

  processBtn: document.getElementById("processBtn"),
  processBtnText: document.getElementById("processBtnText"),
  errorBanner: document.getElementById("errorBanner"),

  resultsSection: document.getElementById("resultsSection"),
  runSummarySubtitle: document.getElementById("runSummarySubtitle"),
  downloadBtn: document.getElementById("downloadBtn"),
  downloadBtnText: document.getElementById("downloadBtnText"),

  kpiRecursiveSec: document.getElementById("kpiRecursiveSec"),
  kpiRecursiveMs: document.getElementById("kpiRecursiveMs"),
  kpiIterativeSec: document.getElementById("kpiIterativeSec"),
  kpiIterativeMs: document.getElementById("kpiIterativeMs"),
  kpiWinner: document.getElementById("kpiWinner"),
  kpiDiffDetail: document.getElementById("kpiDiffDetail"),
  kpiTotalRows: document.getElementById("kpiTotalRows"),
  kpiActiveConfig: document.getElementById("kpiActiveConfig"),

  cMultiplierSlider: document.getElementById("cMultiplierSlider"),
  cMultiplierInput: document.getElementById("cMultiplierInput"),
  resetCBtn: document.getElementById("resetCBtn"),
  bigOStatusBanner: document.getElementById("bigOStatusBanner"),

  benchmarkTableBody: document.getElementById("benchmarkTableBody"),

  previewInfo: document.getElementById("previewInfo"),
  pageSizeSelect: document.getElementById("pageSizeSelect"),
  previewTableHead: document.getElementById("previewTableHead"),
  previewTableBody: document.getElementById("previewTableBody"),
  paginationStatus: document.getElementById("paginationStatus"),
  pageIndicator: document.getElementById("pageIndicator"),
  firstPageBtn: document.getElementById("firstPageBtn"),
  prevPageBtn: document.getElementById("prevPageBtn"),
  nextPageBtn: document.getElementById("nextPageBtn"),
  lastPageBtn: document.getElementById("lastPageBtn"),
};

// ----------------------------------------------------------------------------
// 3. DETEKSI KOLOM & PARSING NILAI NUMERIK
// ----------------------------------------------------------------------------

function detectTargetColumns(headers) {
  let priceCol = null;
  let starsCol = null;

  // Prioritas pencocokan persis terlebih dahulu
  for (let i = 0; i < headers.length; i++) {
    const h = headers[i];
    const norm = String(h).trim().toLowerCase();
    if (norm === "price" || norm === "harga") {
      priceCol = h;
    }
    if (
      norm === "stars" ||
      norm === "ratings" ||
      norm === "rating" ||
      norm === "star"
    ) {
      starsCol = h;
    }
  }

  // Fallback pencocokan substring (hindari listPrice jika sudah ada price)
  if (!priceCol) {
    for (let i = 0; i < headers.length; i++) {
      const h = headers[i];
      const norm = String(h).trim().toLowerCase();
      if (
        (norm.includes("price") && !norm.includes("list")) ||
        norm.includes("harga")
      ) {
        priceCol = h;
        break;
      }
    }
  }

  if (!starsCol) {
    for (let i = 0; i < headers.length; i++) {
      const h = headers[i];
      const norm = String(h).trim().toLowerCase();
      if (norm.includes("star") || norm.includes("rating")) {
        starsCol = h;
        break;
      }
    }
  }

  return { price: priceCol, stars: starsCol };
}

/**
 * Mengonversi nilai kolom menjadi angka untuk keperluan sorting.
 * Nilai kosong / tidak valid ditempatkan di akhir urutan.
 */
function parseNumericValue(raw, isAscending) {
  if (typeof raw === "number" && Number.isFinite(raw)) {
    return raw;
  }
  if (raw !== null && raw !== undefined && raw !== "") {
    const cleaned = String(raw)
      .replace(/[^0-9.,-]/g, "")
      .replace(/,/g, "");
    const parsed = parseFloat(cleaned);
    if (Number.isFinite(parsed)) {
      return parsed;
    }
  }
  return isAscending ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;
}

/**
 * Membungkus baris asli bersama nilai numeriknya agar proses parsing
 * dilakukan sebelum pengukuran performance.now().
 */
function prepareSortableItems(rows, colHeader, isAscending) {
  const items = new Array(rows.length);
  for (let i = 0; i < rows.length; i++) {
    items[i] = {
      row: rows[i],
      val: parseNumericValue(rows[i][colHeader], isAscending),
    };
  }
  return items;
}

function cloneItems(items) {
  const copy = new Array(items.length);
  for (let i = 0; i < items.length; i++) {
    copy[i] = items[i];
  }
  return copy;
}

// ----------------------------------------------------------------------------
// 4. PERSIAPAN DATA UJI (SAMPLING & BOOTSTRAP/DUPLIKASI)
// ----------------------------------------------------------------------------

/**
 * Menyusun daftar ukuran input n untuk pengujian benchmark grafik.
 * Otomatis menggabungkan ukuran kecil (sampling), ukuran asli N, dan
 * ukuran besar (bootstrap/duplikasi) agar kurva O(n log n) terlihat jelas.
 */
function buildBenchmarkSizes(originalLength) {
  const baseCandidates = [100, 500, 1000, 2500, 5000, 10000, 25000, 50000];
  const uniqueMap = new Map();

  for (let i = 0; i < baseCandidates.length; i++) {
    uniqueMap.set(baseCandidates[i], true);
  }

  if (originalLength > 0) {
    uniqueMap.set(originalLength, true);
  }

  // Jika dataset asli sangat besar (> 50.000), tambahkan titik 25% dan 50% agar kurva proporsional
  if (originalLength > 50000) {
    uniqueMap.set(Math.floor(originalLength * 0.25), true);
    uniqueMap.set(Math.floor(originalLength * 0.5), true);
  }

  const rawList = Array.from(uniqueMap.keys());
  return sortNumbersAscending(rawList);
}

/**
 * Membuat data uji ukuran `targetSize` langsung dari dataset asli:
 * - targetSize < N  -> Sampling (mengambil sampel tersebar merata dari dataset asli)
 * - targetSize == N -> Dataset Asli (utuh)
 * - targetSize > N  -> Bootstrap / Duplikasi (pengambilan acak dengan pengembalian dari dataset asli)
 */
function createTestDataset(baseItems, targetSize) {
  const nOriginal = baseItems.length;

  if (targetSize === nOriginal) {
    return {
      items: cloneItems(baseItems),
      method: "Dataset Asli",
      methodClass: "method-original",
    };
  }

  const result = new Array(targetSize);

  if (targetSize < nOriginal) {
    // Sampling dari dataset asli
    const step = nOriginal / targetSize;
    for (let i = 0; i < targetSize; i++) {
      const idx = Math.floor(i * step);
      result[i] = baseItems[idx];
    }
    return {
      items: result,
      method: "Sampling",
      methodClass: "method-sampling",
    };
  }

  // Bootstrap / Duplikasi dari dataset asli untuk ukuran > N
  for (let i = 0; i < targetSize; i++) {
    const idx = Math.floor(Math.random() * nOriginal);
    result[i] = baseItems[idx];
  }
  return {
    items: result,
    method: "Bootstrap / Duplikasi",
    methodClass: "method-bootstrap",
  };
}

// ----------------------------------------------------------------------------
// 5. KALKULASI KONSTANTA c DAN TITIK BATAS n0 UNTUK BIG-O
// ----------------------------------------------------------------------------

/**
 * Menghitung rasio dasar c_basis (detik per operasi) berdasarkan titik uji terbesar
 * agar nilai faktor pengali default (~1.25) menghasilkan kurva c*f(n) dalam detik
 * yang secara alami berada di atas kedua kurva T(n) mulai dari titik n0.
 */
function computeBaseC(results) {
  if (!results || results.length === 0) return 0;
  const last = results[results.length - 1];
  const maxTime = Math.max(last.recursiveSec, last.iterativeSec);
  if (last.nLogN <= 0) return 0;
  if (maxTime > 0) {
    return maxTime / last.nLogN;
  }

  // Fallback jika waktu titik terbesar 0 (jarang terjadi)
  let fallbackMax = 0;
  for (let i = 0; i < results.length; i++) {
    const r = results[i];
    if (r.nLogN > 0) {
      const ratio = Math.max(r.recursiveSec, r.iterativeSec) / r.nLogN;
      if (ratio > fallbackMax) fallbackMax = ratio;
    }
  }
  return fallbackMax > 0 ? fallbackMax : 1e-8;
}

/**
 * Menghitung kurva c * f(n) (dalam detik) dan mencari indeks titik n0 terkecil
 * di mana T_rek(n) <= c*f(n) DAN T_iter(n) <= c*f(n) berlaku untuk SEMUA n >= n0.
 */
function evaluateBigO(results, cValue) {
  const cfValues = new Array(results.length);
  const satisfies = new Array(results.length);

  for (let i = 0; i < results.length; i++) {
    const r = results[i];
    const cfSec = cValue * r.nLogN;
    cfValues[i] = cfSec;
    satisfies[i] = r.recursiveSec <= cfSec && r.iterativeSec <= cfSec;
  }

  // Cari indeks terkecil n0 yang memenuhi secara konsisten sampai titik terakhir
  let n0Index = -1;
  if (results.length > 0 && satisfies[results.length - 1]) {
    n0Index = results.length - 1;
    for (let i = results.length - 2; i >= 0; i--) {
      if (satisfies[i]) {
        n0Index = i;
      } else {
        break;
      }
    }
  }

  return {
    cfValues,
    satisfies,
    n0Index,
    n0Value: n0Index >= 0 ? results[n0Index].n : null,
  };
}

/**
 * Plugin Chart.js kustom untuk menggambar garis vertikal putus-putus pada titik n0
 * (menandai awal domain di mana kedua kurva T(n) <= c * n log2 n).
 */
const n0VerticalLinePlugin = {
  id: "n0VerticalLine",
  afterDatasetsDraw(chart, _args, pluginOptions) {
    const n0Index =
      pluginOptions && typeof pluginOptions.n0Index === "number"
        ? pluginOptions.n0Index
        : -1;
    if (n0Index < 0) return;

    const { ctx, chartArea, scales } = chart;
    if (!chartArea || !scales || !scales.x) return;

    const xPos = scales.x.getPixelForValue(n0Index);
    if (!Number.isFinite(xPos)) return;

    ctx.save();

    // Area arsiran tipis di sebelah kanan n0 (domain n >= n0)
    ctx.fillStyle = "rgba(217, 119, 6, 0.06)";
    ctx.fillRect(
      xPos,
      chartArea.top,
      chartArea.right - xPos,
      chartArea.bottom - chartArea.top,
    );

    // Garis vertikal putus-putus pada x = n0
    ctx.beginPath();
    ctx.setLineDash([5, 5]);
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#b45309";
    ctx.moveTo(xPos, chartArea.top);
    ctx.lineTo(xPos, chartArea.bottom);
    ctx.stroke();
    ctx.setLineDash([]);

    // Label pill untuk n0 di bagian atas garis
    const labelText = `n₀ = ${Number(pluginOptions.n0Value).toLocaleString("id-ID")}`;
    ctx.font = "600 11px 'JetBrains Mono', monospace";
    const textWidth = ctx.measureText(labelText).width;
    const padX = 8;
    const boxW = textWidth + padX * 2;
    const boxH = 22;

    // Pastikan label tidak terpotong di tepi kiri atau kanan grafik
    let boxX = xPos - boxW / 2;
    if (boxX < chartArea.left + 4) boxX = chartArea.left + 4;
    if (boxX + boxW > chartArea.right - 4) boxX = chartArea.right - boxW - 4;
    const boxY = chartArea.top + 6;

    ctx.fillStyle = "#fffbeb";
    ctx.strokeStyle = "#d97706";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(boxX, boxY, boxW, boxH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#92400e";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(labelText, boxX + boxW / 2, boxY + boxH / 2);

    ctx.restore();
  },
};

// ----------------------------------------------------------------------------
// 6. PENANGANAN UPLOAD FILE (.XLSX & .CSV)
// ----------------------------------------------------------------------------

function showError(message) {
  dom.errorBanner.textContent = message;
  dom.errorBanner.classList.remove("hidden");
}

function clearError() {
  dom.errorBanner.textContent = "";
  dom.errorBanner.classList.add("hidden");
}

function resetFileState() {
  state.rawRows = [];
  state.headers = [];
  state.fileName = "";
  state.sortedRows = [];
  state.benchmarkResults = [];
  state.detectedCols = { price: null, stars: null };

  dom.fileInput.value = "";
  dom.fileStatus.classList.add("hidden");
  dom.columnDetectionInfo.classList.add("hidden");
  dom.dropZone.classList.remove("hidden");
  dom.resultsSection.classList.add("hidden");
  dom.processBtn.disabled = true;

  dom.priceColDetected.textContent = "Menunggu dataset...";
  dom.starsColDetected.textContent = "Menunggu dataset...";
  dom.optPriceCard.classList.remove("disabled");
  dom.optStarsCard.classList.remove("disabled");
  document.querySelector('input[name="sortColumn"][value="price"]').disabled =
    false;
  document.querySelector('input[name="sortColumn"][value="stars"]').disabled =
    false;
  clearError();
}

function handleFileUpload(file) {
  clearError();
  if (!file) return;

  const lowerName = file.name.toLowerCase();
  const isCsv = lowerName.endsWith(".csv");
  const isXlsx = lowerName.endsWith(".xlsx");

  if (!isCsv && !isXlsx) {
    showError(
      "Format file tidak didukung. Harap unggah file berformat .xlsx atau .csv.",
    );
    return;
  }

  if (typeof XLSX === "undefined") {
    showError(
      "Library SheetJS gagal dimuat. Pastikan koneksi internet aktif lalu muat ulang halaman.",
    );
    return;
  }

  const reader = new FileReader();
  reader.onload = function (event) {
    try {
      const data = new Uint8Array(event.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const firstSheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[firstSheetName];

      const jsonRows = XLSX.utils.sheet_to_json(worksheet, { defval: "" });
      if (!jsonRows || jsonRows.length === 0) {
        showError("Dataset kosong atau tidak memiliki baris data.");
        return;
      }

      const headers = Object.keys(jsonRows[0]);
      const detected = detectTargetColumns(headers);

      if (!detected.price && !detected.stars) {
        showError(
          "Kolom harga (price) maupun ratings/stars tidak ditemukan di file ini. Pastikan header dataset sesuai.",
        );
        return;
      }

      state.rawRows = jsonRows;
      state.headers = headers;
      state.fileName = file.name;
      state.fileExt = isXlsx ? "xlsx" : "csv";
      state.detectedCols = detected;

      updateUIAfterUpload();
    } catch (err) {
      console.error(err);
      showError(
        "Gagal membaca file dataset. Pastikan file tidak rusak dan berformat .xlsx atau .csv yang valid.",
      );
    }
  };

  reader.onerror = function () {
    showError("Terjadi kesalahan saat membaca file dari perangkat.");
  };

  reader.readAsArrayBuffer(file);
}

function updateUIAfterUpload() {
  dom.dropZone.classList.add("hidden");
  dom.fileStatus.classList.remove("hidden");
  dom.fileFormatBadge.textContent = state.fileExt.toUpperCase();
  dom.fileNameDisplay.textContent = state.fileName;
  dom.fileStatsDisplay.textContent = `${state.rawRows.length.toLocaleString("id-ID")} baris • ${state.headers.length} kolom`;

  dom.columnDetectionInfo.innerHTML = `<strong>Kolom terdeteksi:</strong> ${state.headers.map((h) => `<code>${escapeHtml(h)}</code>`).join(" ")}`;
  dom.columnDetectionInfo.classList.remove("hidden");

  const priceInput = document.querySelector(
    'input[name="sortColumn"][value="price"]',
  );
  const starsInput = document.querySelector(
    'input[name="sortColumn"][value="stars"]',
  );

  if (state.detectedCols.price) {
    priceInput.disabled = false;
    dom.optPriceCard.classList.remove("disabled");
    dom.priceColDetected.textContent = `Kolom: "${state.detectedCols.price}"`;
  } else {
    priceInput.disabled = true;
    dom.optPriceCard.classList.add("disabled");
    dom.priceColDetected.textContent = "Kolom tidak ditemukan";
  }

  if (state.detectedCols.stars) {
    starsInput.disabled = false;
    dom.optStarsCard.classList.remove("disabled");
    dom.starsColDetected.textContent = `Kolom: "${state.detectedCols.stars}"`;
  } else {
    starsInput.disabled = true;
    dom.optStarsCard.classList.add("disabled");
    dom.starsColDetected.textContent = "Kolom tidak ditemukan";
  }

  // Pilih otomatis opsi yang tersedia jika opsi saat ini nonaktif
  if (priceInput.checked && priceInput.disabled && !starsInput.disabled) {
    starsInput.checked = true;
  } else if (
    starsInput.checked &&
    starsInput.disabled &&
    !priceInput.disabled
  ) {
    priceInput.checked = true;
  }

  dom.processBtn.disabled = false;
  dom.resultsSection.classList.add("hidden");
}

// ----------------------------------------------------------------------------
// 7. PROSES SORTING & BENCHMARK
// ----------------------------------------------------------------------------

function processDataset() {
  clearError();
  if (state.rawRows.length === 0) {
    showError("Silakan unggah dataset terlebih dahulu.");
    return;
  }

  const selectedColType = document.querySelector(
    'input[name="sortColumn"]:checked',
  ).value;
  const selectedOrder = document.querySelector(
    'input[name="sortOrder"]:checked',
  ).value;
  const targetHeader = state.detectedCols[selectedColType];

  if (!targetHeader) {
    showError("Kolom yang dipilih tidak tersedia pada dataset yang diunggah.");
    return;
  }

  const isAscending = selectedOrder === "asc";

  dom.processBtn.disabled = true;
  dom.processBtnText.textContent = "Memproses & Mengukur Kompleksitas...";

  // Beri jeda singkat agar status tombol sempat ter-render sebelum proses komputasi
  setTimeout(() => {
    try {
      // 1. Siapkan data asli (di luar pengukuran waktu)
      const baseItems = prepareSortableItems(
        state.rawRows,
        targetHeader,
        isAscending,
      );
      const dataOriginalRec = cloneItems(baseItems);
      const dataOriginalIter = cloneItems(baseItems);

      // 2. Pengukuran waktu murni untuk DATASET ASLI (Rekursif)
      const tRecStart = performance.now();
      mergeSortRecursive(dataOriginalRec, isAscending);
      const tRecEnd = performance.now();
      const origRecMs = tRecEnd - tRecStart;
      const origRecSec = origRecMs / 1000;

      // 3. Pengukuran waktu murni untuk DATASET ASLI (Iteratif)
      const tIterStart = performance.now();
      mergeSortIterative(dataOriginalIter, isAscending);
      const tIterEnd = performance.now();
      const origIterMs = tIterEnd - tIterStart;
      const origIterSec = origIterMs / 1000;

      // 4. Ekstrak hasil sorting dataset asli untuk preview & unduhan
      const sortedRows = new Array(dataOriginalIter.length);
      for (let i = 0; i < dataOriginalIter.length; i++) {
        sortedRows[i] = dataOriginalIter[i].row;
      }

      state.sortedRows = sortedRows;
      state.activeSortColHeader = targetHeader;
      state.activeSortType = selectedColType;
      state.activeSortOrder = selectedOrder;
      state.currentPage = 1;

      // 5. Benchmark multi-n untuk grafik (1x eksekusi per ukuran n)
      const benchmarkSizes = buildBenchmarkSizes(baseItems.length);
      const benchmarkResults = [];

      for (let i = 0; i < benchmarkSizes.length; i++) {
        const sizeN = benchmarkSizes[i];
        const testData = createTestDataset(baseItems, sizeN);

        let recSec;
        let iterSec;

        if (sizeN === baseItems.length) {
          recSec = origRecSec;
          iterSec = origIterSec;
        } else {
          const copyRec = cloneItems(testData.items);
          const copyIter = cloneItems(testData.items);

          const bRecStart = performance.now();
          mergeSortRecursive(copyRec, isAscending);
          const bRecEnd = performance.now();
          recSec = (bRecEnd - bRecStart) / 1000;

          const bIterStart = performance.now();
          mergeSortIterative(copyIter, isAscending);
          const bIterEnd = performance.now();
          iterSec = (bIterEnd - bIterStart) / 1000;
        }

        const nLogN = sizeN > 0 ? sizeN * Math.log2(sizeN) : 0;

        benchmarkResults.push({
          n: sizeN,
          method: testData.method,
          methodClass: testData.methodClass,
          recursiveSec: recSec,
          iterativeSec: iterSec,
          nLogN: nLogN,
        });
      }

      state.benchmarkResults = benchmarkResults;
      state.cBase = computeBaseC(benchmarkResults);
      state.cMultiplier = DEFAULT_C_MULTIPLIER;
      dom.cMultiplierSlider.value = String(DEFAULT_C_MULTIPLIER);
      dom.cMultiplierInput.value = DEFAULT_C_MULTIPLIER.toFixed(2);

      // 6. Render semua output ke UI
      renderSummaryKPIs(origRecSec, origRecMs, origIterSec, origIterMs);
      renderComparisonChart(benchmarkResults);
      updateBigOViews();
      renderPreviewTable();

      dom.resultsSection.classList.remove("hidden");
      dom.resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (err) {
      console.error(err);
      showError("Terjadi kesalahan saat memproses dataset.");
    } finally {
      dom.processBtn.disabled = false;
      dom.processBtnText.textContent = "Proses Dataset";
    }
  }, 40);
}

// ----------------------------------------------------------------------------
// 8. RENDER RINGKASAN T(n), GRAFIK, TABEL BENCHMARK, & PREVIEW
// ----------------------------------------------------------------------------

function renderSummaryKPIs(recSec, recMs, iterSec, iterMs) {
  const orderLabel =
    state.activeSortOrder === "asc"
      ? "Ascending (Terkecil → Terbesar)"
      : "Descending (Terbesar → Terkecil)";
  const colLabel = state.activeSortType === "price" ? "Harga" : "Ratings/Stars";

  dom.runSummarySubtitle.textContent = `Pengurutan berdasarkan kolom "${state.activeSortColHeader}" (${colLabel}) secara ${orderLabel}.`;

  dom.kpiRecursiveSec.textContent = `${recSec.toFixed(6)} detik`;
  dom.kpiRecursiveMs.textContent = `${recMs.toFixed(3)} milidetik`;

  dom.kpiIterativeSec.textContent = `${iterSec.toFixed(6)} detik`;
  dom.kpiIterativeMs.textContent = `${iterMs.toFixed(3)} milidetik`;

  const diffSec = Math.abs(recSec - iterSec);
  if (iterSec < recSec) {
    const pct = recSec > 0 ? ((diffSec / recSec) * 100).toFixed(1) : "0.0";
    dom.kpiWinner.textContent = "Iteratif Lebih Cepat";
    dom.kpiDiffDetail.textContent = `Selisih ${diffSec.toFixed(6)} detik (${pct}%)`;
  } else if (recSec < iterSec) {
    const pct = iterSec > 0 ? ((diffSec / iterSec) * 100).toFixed(1) : "0.0";
    dom.kpiWinner.textContent = "Rekursif Lebih Cepat";
    dom.kpiDiffDetail.textContent = `Selisih ${diffSec.toFixed(6)} detik (${pct}%)`;
  } else {
    dom.kpiWinner.textContent = "Waktu Setara";
    dom.kpiDiffDetail.textContent = "Selisih 0.000000 detik";
  }

  dom.kpiTotalRows.textContent = `${state.sortedRows.length.toLocaleString("id-ID")} baris`;
  dom.kpiActiveConfig.textContent = `${state.activeSortColHeader} • ${state.activeSortOrder.toUpperCase()}`;

  dom.downloadBtnText.textContent = `Unduh Hasil (.${state.fileExt})`;
}

/**
 * Memperbarui grafik Big-O, garis batas n0, banner status, dan tabel benchmark
 * secara real-time saat faktor pengali c diubah.
 */
function updateBigOViews() {
  const results = state.benchmarkResults;
  if (!results || results.length === 0) return;

  const cValue = state.cBase * state.cMultiplier;
  const evalResult = evaluateBigO(results, cValue);

  const cFormatted = cValue.toExponential(2);
  if (evalResult.n0Index >= 0) {
    dom.bigOStatusBanner.classList.remove("status-warning");
    dom.bigOStatusBanner.innerHTML = `<strong>Terbukti O(n log₂ n):</strong> T(n) &le; c&middot;f(n) untuk semua <strong>n &ge; n₀ = ${evalResult.n0Value.toLocaleString("id-ID")}</strong> (c = <code>${cFormatted} detik</code>)`;
  } else {
    dom.bigOStatusBanner.classList.add("status-warning");
    dom.bigOStatusBanner.innerHTML = `<strong>Belum memayungi T(n) hingga n terbesar</strong> (c = <code>${cFormatted} detik</code>). Naikkan faktor pengali <em>c</em> agar c&middot;f(n) berada di atas kedua kurva.`;
  }

  renderBigOChart(results, evalResult, cFormatted);
  renderBenchmarkTable(results, evalResult);
}

function renderBenchmarkTable(results, evalResult) {
  dom.benchmarkTableBody.innerHTML = results
    .map((item, idx) => {
      const cfSec = evalResult.cfValues[idx];
      let statusHtml;
      if (idx === evalResult.n0Index) {
        statusHtml =
          '<span class="status-badge status-n0">Mulai n₀ (T(n) &le; c&middot;f(n))</span>';
      } else if (evalResult.n0Index >= 0 && idx > evalResult.n0Index) {
        statusHtml =
          '<span class="status-badge status-ok">Memenuhi (n &ge; n₀)</span>';
      } else if (evalResult.satisfies[idx]) {
        statusHtml =
          '<span class="status-badge status-ok">T(n) &le; c&middot;f(n)</span>';
      } else {
        statusHtml =
          '<span class="status-badge status-below">T(n) &gt; c&middot;f(n)</span>';
      }

      return `
      <tr>
        <td class="num">${item.n.toLocaleString("id-ID")}</td>
        <td><span class="method-badge ${item.methodClass}">${item.method}</span></td>
        <td class="num">${item.recursiveSec.toFixed(6)}</td>
        <td class="num">${item.iterativeSec.toFixed(6)}</td>
        <td class="num">${cfSec.toFixed(6)}</td>
        <td>${statusHtml}</td>
      </tr>
    `;
    })
    .join("");
}

function renderComparisonChart(results) {
  if (typeof Chart === "undefined") {
    showError(
      "Library Chart.js gagal dimuat. Pastikan koneksi internet aktif untuk melihat grafik.",
    );
    return;
  }

  const labels = results.map((r) => r.n.toLocaleString("id-ID"));
  const recursiveData = results.map((r) => Number(r.recursiveSec.toFixed(6)));
  const iterativeData = results.map((r) => Number(r.iterativeSec.toFixed(6)));

  if (state.comparisonChart) {
    state.comparisonChart.destroy();
  }

  const commonFont = { family: "'Plus Jakarta Sans', sans-serif", size: 12 };

  const ctxComp = document.getElementById("comparisonChart").getContext("2d");
  state.comparisonChart = new Chart(ctxComp, {
    type: "line",
    data: {
      labels: labels,
      datasets: [
        {
          label: "Merge Sort Rekursif (detik)",
          data: recursiveData,
          borderColor: "#4f46e5",
          backgroundColor: "rgba(79, 70, 229, 0.12)",
          borderWidth: 2.5,
          pointRadius: 4,
          pointHoverRadius: 6,
          tension: 0.25,
          fill: true,
        },
        {
          label: "Merge Sort Iteratif (detik)",
          data: iterativeData,
          borderColor: "#0d9488",
          backgroundColor: "rgba(13, 148, 136, 0.12)",
          borderWidth: 2.5,
          pointRadius: 4,
          pointHoverRadius: 6,
          tension: 0.25,
          fill: true,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          labels: { font: commonFont, usePointStyle: true },
        },
        tooltip: {
          callbacks: {
            label: (ctx) =>
              `${ctx.dataset.label}: ${Number(ctx.parsed.y).toFixed(6)} detik`,
          },
        },
      },
      scales: {
        x: {
          title: { display: true, text: "Ukuran Input (n)", font: commonFont },
          grid: { color: "#f1f5f9" },
        },
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: "Waktu Eksekusi T(n) (detik)",
            font: commonFont,
          },
          grid: { color: "#e2e8f0" },
        },
      },
    },
  });
}

function renderBigOChart(results, evalResult, cFormatted) {
  if (typeof Chart === "undefined") {
    return;
  }

  const labels = results.map((r) => r.n.toLocaleString("id-ID"));
  const recursiveData = results.map((r) => Number(r.recursiveSec.toFixed(6)));
  const iterativeData = results.map((r) => Number(r.iterativeSec.toFixed(6)));
  const cfData = evalResult.cfValues.map((v) => Number(v.toFixed(6)));

  if (state.bigOChart) {
    state.bigOChart.destroy();
  }

  const commonFont = { family: "'Plus Jakarta Sans', sans-serif", size: 12 };

  const ctxBigO = document.getElementById("bigOChart").getContext("2d");
  state.bigOChart = new Chart(ctxBigO, {
    type: "line",
    data: {
      labels: labels,
      datasets: [
        {
          label: "Rekursif T(n) (detik)",
          data: recursiveData,
          borderColor: "#4f46e5",
          backgroundColor: "#4f46e5",
          borderWidth: 2,
          pointRadius: 3.5,
          tension: 0.25,
        },
        {
          label: "Iteratif T(n) (detik)",
          data: iterativeData,
          borderColor: "#0d9488",
          backgroundColor: "#0d9488",
          borderWidth: 2,
          pointRadius: 3.5,
          tension: 0.25,
        },
        {
          label: `c·n log₂ n (c=${cFormatted})`,
          data: cfData,
          borderColor: "#d97706",
          backgroundColor: "#d97706",
          borderWidth: 2.5,
          borderDash: [6, 5],
          pointRadius: 3.5,
          tension: 0.25,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 180 },
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          labels: { font: commonFont, usePointStyle: true },
        },
        tooltip: {
          callbacks: {
            label: (ctx) =>
              `${ctx.dataset.label}: ${Number(ctx.parsed.y).toFixed(6)} detik`,
          },
        },
        n0VerticalLine: {
          n0Index: evalResult.n0Index,
          n0Value: evalResult.n0Value,
        },
      },
      scales: {
        x: {
          title: { display: true, text: "Ukuran Input (n)", font: commonFont },
          grid: { color: "#f1f5f9" },
        },
        y: {
          beginAtZero: true,
          title: { display: true, text: "Waktu (detik)", font: commonFont },
          grid: { color: "#e2e8f0" },
        },
      },
    },
    plugins: [n0VerticalLinePlugin],
  });
}

function renderPreviewTable() {
  const total = state.sortedRows.length;
  const totalPages = Math.max(1, Math.ceil(total / state.pageSize));
  if (state.currentPage > totalPages) {
    state.currentPage = totalPages;
  }

  const startIdx = (state.currentPage - 1) * state.pageSize;
  const endIdx = Math.min(startIdx + state.pageSize, total);

  // Render Header
  const headerCells = ['<th class="num">#</th>'];
  for (let i = 0; i < state.headers.length; i++) {
    const h = state.headers[i];
    const isSorted = h === state.activeSortColHeader;
    const isNum =
      h === state.detectedCols.price || h === state.detectedCols.stars;
    const classes = [];
    if (isNum) classes.push("num");
    if (isSorted) classes.push("sorted-col");

    const arrow = isSorted
      ? state.activeSortOrder === "asc"
        ? " ▲"
        : " ▼"
      : "";
    headerCells.push(
      `<th class="${classes.join(" ")}">${escapeHtml(h)}${arrow}</th>`,
    );
  }
  dom.previewTableHead.innerHTML = `<tr>${headerCells.join("")}</tr>`;

  // Render Body
  const bodyRowsHtml = [];
  for (let i = startIdx; i < endIdx; i++) {
    const row = state.sortedRows[i];
    const cells = [`<td class="num">${(i + 1).toLocaleString("id-ID")}</td>`];

    for (let c = 0; c < state.headers.length; c++) {
      const h = state.headers[c];
      const val = row[h] !== undefined && row[h] !== null ? row[h] : "";
      const isNum =
        h === state.detectedCols.price || h === state.detectedCols.stars;
      const cellClass = isNum ? ' class="num"' : "";
      const strVal = String(val);
      cells.push(
        `<td${cellClass} title="${escapeHtml(strVal)}">${escapeHtml(strVal)}</td>`,
      );
    }
    bodyRowsHtml.push(`<tr>${cells.join("")}</tr>`);
  }
  dom.previewTableBody.innerHTML = bodyRowsHtml.join("");

  // Update info paginasi
  dom.previewInfo.textContent = `Menampilkan data terurut berdasarkan "${state.activeSortColHeader}" (${state.activeSortOrder.toUpperCase()}).`;
  dom.paginationStatus.textContent = `Menampilkan baris ${(startIdx + 1).toLocaleString("id-ID")} – ${endIdx.toLocaleString("id-ID")} dari ${total.toLocaleString("id-ID")} data`;
  dom.pageIndicator.textContent = `Hal ${state.currentPage} / ${totalPages}`;

  dom.firstPageBtn.disabled = state.currentPage <= 1;
  dom.prevPageBtn.disabled = state.currentPage <= 1;
  dom.nextPageBtn.disabled = state.currentPage >= totalPages;
  dom.lastPageBtn.disabled = state.currentPage >= totalPages;
}

// ----------------------------------------------------------------------------
// 9. UNDUH FILE HASIL SORTING (OTOMATIS MENGIKUTI FORMAT ASLI)
// ----------------------------------------------------------------------------

function downloadSortedFile() {
  if (state.sortedRows.length === 0) return;

  const baseName = state.fileName.replace(/\.(csv|xlsx)$/i, "");
  const suffix = `sorted_${state.activeSortColHeader}_${state.activeSortOrder}`;
  const outName = `${baseName}_${suffix}.${state.fileExt}`;

  if (state.fileExt === "xlsx") {
    const worksheet = XLSX.utils.json_to_sheet(state.sortedRows, {
      header: state.headers,
    });
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sorted_Data");
    XLSX.writeFile(workbook, outName);
  } else {
    // Ekspor CSV dengan escaping standar RFC 4180
    const csvLines = [];
    csvLines.push(state.headers.map(escapeCsvCell).join(","));

    for (let i = 0; i < state.sortedRows.length; i++) {
      const row = state.sortedRows[i];
      const line = state.headers.map((h) => escapeCsvCell(row[h])).join(",");
      csvLines.push(line);
    }

    const csvContent = "\uFEFF" + csvLines.join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = outName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
}

function escapeCsvCell(value) {
  const str = value === null || value === undefined ? "" : String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// ----------------------------------------------------------------------------
// 10. EVENT LISTENERS
// ----------------------------------------------------------------------------

dom.fileInput.addEventListener("change", (e) => {
  if (e.target.files && e.target.files.length > 0) {
    handleFileUpload(e.target.files[0]);
  }
});

dom.dropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dom.dropZone.classList.add("drag-over");
});

dom.dropZone.addEventListener("dragleave", () => {
  dom.dropZone.classList.remove("drag-over");
});

dom.dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  dom.dropZone.classList.remove("drag-over");
  if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
    handleFileUpload(e.dataTransfer.files[0]);
  }
});

dom.clearFileBtn.addEventListener("click", resetFileState);
dom.processBtn.addEventListener("click", processDataset);
dom.downloadBtn.addEventListener("click", downloadSortedFile);

// Kontrol Faktor Pengali c (real-time update grafik Big-O & tabel benchmark)
dom.cMultiplierSlider.addEventListener("input", (e) => {
  const val = parseFloat(e.target.value);
  if (Number.isFinite(val) && val > 0) {
    state.cMultiplier = val;
    dom.cMultiplierInput.value = val.toFixed(2);
    updateBigOViews();
  }
});

dom.cMultiplierInput.addEventListener("input", (e) => {
  const val = parseFloat(e.target.value);
  if (Number.isFinite(val) && val > 0) {
    state.cMultiplier = val;
    const clamped = Math.min(3, Math.max(0.5, val));
    dom.cMultiplierSlider.value = String(clamped);
    updateBigOViews();
  }
});

dom.resetCBtn.addEventListener("click", () => {
  state.cMultiplier = DEFAULT_C_MULTIPLIER;
  dom.cMultiplierSlider.value = String(DEFAULT_C_MULTIPLIER);
  dom.cMultiplierInput.value = DEFAULT_C_MULTIPLIER.toFixed(2);
  updateBigOViews();
});

dom.pageSizeSelect.addEventListener("change", (e) => {
  state.pageSize = parseInt(e.target.value, 10) || 25;
  state.currentPage = 1;
  renderPreviewTable();
});

dom.firstPageBtn.addEventListener("click", () => {
  state.currentPage = 1;
  renderPreviewTable();
});

dom.prevPageBtn.addEventListener("click", () => {
  if (state.currentPage > 1) {
    state.currentPage--;
    renderPreviewTable();
  }
});

dom.nextPageBtn.addEventListener("click", () => {
  const totalPages = Math.max(
    1,
    Math.ceil(state.sortedRows.length / state.pageSize),
  );
  if (state.currentPage < totalPages) {
    state.currentPage++;
    renderPreviewTable();
  }
});

dom.lastPageBtn.addEventListener("click", () => {
  state.currentPage = Math.max(
    1,
    Math.ceil(state.sortedRows.length / state.pageSize),
  );
  renderPreviewTable();
});
