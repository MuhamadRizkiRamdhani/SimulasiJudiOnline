import { BARx3, BARx1, Cherry, Seven, IgnoreStartSymbolCount } from './constants.js';

/**
 * Win Controller - Mengontrol persentase kemenangan di permainan slot
 * @param {Object} options - Opsi untuk win controller
 * @param {number} options.winPercentage - Persentase kemenangan (0-100)
 * @constructor
 */
export function WinController(options = {}) {
  /**
   * @public
   * @type {number}
   */
  this.winPercentage = options.winPercentage || 0;

  /**
   * @public
   * @readonly
   * @type {number}
   */
  this.totalSpins = 0;

  /**
   * @public
   * @readonly
   * @type {number}
   */
  this.totalWins = 0;

  /**
   * @private
   * @description Tentukan apakah spin ini seharusnya menang berdasarkan persentase
   * @returns {boolean}
   */
  this.shouldWin = () => {
    if (this.winPercentage === 0) return false;
    if (this.winPercentage === 100) return true;
    return Math.random() * 100 < this.winPercentage;
  };

  /**
   * @public
   * @description Dapatkan kombinasi pemenang untuk baris tertentu
   * @param {string[]} symbolKeys - Kunci simbol yang tersedia
   * @returns {string[]} - Array 3 simbol yang sama untuk kombinasi pemenang
   */
  this.getWinningCombination = (symbolKeys) => {
    // Pilih simbol pemenang secara acak
    const randomIndex = Math.floor(Math.random() * symbolKeys.length);
    const symbol = symbolKeys[randomIndex];
    return [symbol, symbol, symbol];
  };

  /**
   * @public
   * @description Atur simbol di reel untuk memastikan tidak ada kemenangan (natural/random looking)
   * @param {Reel[]} reels - Array dari reel
   * @param {number} rowsToCheck - Jumlah baris yang dapat diperiksa
   * @returns {void}
   */
  this.setNoWinSymbols = (reels, rowsToCheck) => {
    const symbolKeys = reels[0].symbolKeys;
    
    // Strategy: Shift setiap reel agar tidak ada 3 yang sama
    // Reel 1 = random, Reel 2 = Reel 1 offset +1, Reel 3 = Reel 1 offset +2
    // Ini terlihat natural tapi PASTI tidak match
    
    for (let winRowIndex = 0; winRowIndex < rowsToCheck; winRowIndex++) {
      const blockIndex = IgnoreStartSymbolCount + winRowIndex;
      
      // Ambil simbol dari reel 1 (yang sudah di-spin random)
      const reel1Symbol = reels[0].blocks[blockIndex]?.symbol;
      
      if (reel1Symbol) {
        // Cari index dari simbol ini
        const baseIndex = symbolKeys.indexOf(reel1Symbol);
        
        // Set reel 2 = simbol berikutnya (shift +1)
        const reel2Index = (baseIndex + 1) % symbolKeys.length;
        if (reels[1].blocks[blockIndex]) {
          reels[1].blocks[blockIndex].symbol = symbolKeys[reel2Index];
        }
        
        // Set reel 3 = simbol 2 langkah berikutnya (shift +2)
        const reel3Index = (baseIndex + 2) % symbolKeys.length;
        if (reels[2].blocks[blockIndex]) {
          reels[2].blocks[blockIndex].symbol = symbolKeys[reel3Index];
        }
      }
    }
  };

  /**
   * @public
   * @description Atur simbol di reel untuk memastikan kemenangan (minimal 1 baris match)
   * @param {Reel[]} reels - Array dari reel
   * @param {number} rowsToCheck - Jumlah baris yang dapat diperiksa
   * @returns {void}
   */
  this.setWinSymbols = (reels, rowsToCheck) => {
    // Pilih 1 baris random untuk dipaksa menang
    const winRowIndex = Math.floor(Math.random() * rowsToCheck);
    const blockIndex = IgnoreStartSymbolCount + winRowIndex;
    
    // Pilih simbol random untuk jackpot
    const symbolKeys = reels[0].symbolKeys;
    const randomIndex = Math.floor(Math.random() * symbolKeys.length);
    const winSymbol = symbolKeys[randomIndex];
    
    // Set semua reel di baris itu ke simbol yang sama
    reels.forEach((reel) => {
      if (reel.blocks[blockIndex]) {
        reel.blocks[blockIndex].symbol = winSymbol;
      }
    });
  };

  /**
   * @public
   * @description Atur simbol di reel untuk memastikan kemenangan atau kekalahan
   * @param {Reel[]} reels - Array dari reel
   * @param {boolean} shouldWin - Apakah permainan harus menang
   * @param {number} rowsToCheck - Jumlah baris yang dapat diperiksa
   * @returns {void}
   */
  this.setReelSymbols = (reels, shouldWin, rowsToCheck) => {
    if (shouldWin) {
      this.setWinSymbols(reels, rowsToCheck);
    } else {
      this.setNoWinSymbols(reels, rowsToCheck);
    }
  };

  /**
   * @public
   * @description Reset statistik
   * @returns {void}
   */
  this.reset = () => {
    this.totalSpins = 0;
    this.totalWins = 0;
  };

  /**
   * @public
   * @description Catat spin baru dan update statistik
   * @param {boolean} hasWon - Apakah spin ini menang
   * @returns {void}
   */
  this.recordSpin = (hasWon) => {
    this.totalSpins++;
    if (hasWon) {
      this.totalWins++;
    }
  };

  /**
   * @public
   * @description Dapatkan persentase kemenangan aktual
   * @returns {number}
   */
  this.getActualWinPercentage = () => {
    if (this.totalSpins === 0) return 0;
    return (this.totalWins / this.totalSpins) * 100;
  };
}
