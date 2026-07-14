import GUI from 'https://cdn.jsdelivr.net/npm/lil-gui@0.19/+esm';
import { Easing } from 'https://unpkg.com/@tweenjs/tween.js@23.1.3/dist/tween.esm.js';
import { BARx1, BARx2, BARx3, Cherry, ModeFixed, ModeRandom, Seven } from './constants.js';
import { Slot } from './slot.mjs';

export const gui = new GUI();
const symbols = { Random: '', BARx1: BARx1, BARx2, BARx3, Seven, Cherry };
const functions = {
  Linear: Easing.Linear.None,
  BackIn: Easing.Back.In,
  BackOut: Easing.Back.Out,
  BackInOut: Easing.Back.InOut,
  BounceIn: Easing.Bounce.In,
  BounceOut: Easing.Bounce.Out,
  BounceInOut: Easing.Bounce.InOut,
  CircularIn: Easing.Circular.In,
  CircularOut: Easing.Circular.Out,
  CircularInOut: Easing.Circular.InOut,
  CubicIn: Easing.Cubic.In,
  CubicOut: Easing.Cubic.Out,
  CubicInOut: Easing.Cubic.InOut,
  ElasticIn: Easing.Elastic.In,
  ElasticOut: Easing.Elastic.Out,
  ElasticInOut: Easing.Elastic.InOut,
};

/**
 * @param {Slot} slot
 * @param {Engine} engine
 * @returns {void}
 */
export const configureTweakPane = (slot, engine) => {
  gui.title('Mesin Slot');

  // Adjust GUI for mobile
  if (window.innerWidth <= 480) {
    gui.domElement.style.maxHeight = '60vh';
    gui.domElement.style.overflowY = 'auto';
  }

  // Hide GUI by default on mobile
  gui.hide();

  const player = gui.addFolder('Pemain', slot.player);
  player.add(slot.options.player, 'credits', 0, 100000000, 1000).name('Saldo');
  player.add(slot.options.player, 'bet', 50000, slot.options.player.MAX_BET, 50000).name('Pasang');
  player.onFinishChange(() => {
    slot.player.onUpdate(slot.options.player.credits, slot.options.player.bet);
  });

  gui.add(slot.options, 'mode', { Acak: ModeRandom, Tetap: ModeFixed }).name('Mode');
  const fixed = gui.addFolder('Simbol Tetap');
  if (slot.options.mode === ModeRandom) fixed.hide();
  gui.add(engine.options, 'FPS', 6, 60, 1);

  const reel = gui.addFolder('Konfigurasi Reel', slot.options.reel);
  reel.add(slot.options.reel, 'rows', 1, 5, 1).name('Baris');
  reel.add(slot.options.reel, 'cols', 3, 7, 1).name('Kolom');
  const animation = reel.addFolder('Animasi');
  animation.add(slot.options.reel, 'animationTime', 200, 5000, 100).name('Durasi Animasi');
  animation.add(slot.options.reel, 'animationFunction', functions).name('Jenis Animasi');

  const block = gui.addFolder('Konfigurasi Blok', slot.options.block);
  block
    .addColor(slot.options.color, 'background')
    .name('Warna Latar')
    .onChange(() => slot.reset());
  block.addColor(slot.options.color, 'border').name('Warna Batas');
  block.add(slot.options.block, 'width', 16, 256, 8).name('Lebar');
  block.add(slot.options.block, 'height', 16, 256, 8).name('Tinggi');
  block.add(slot.options.block, 'lineWidth', 0, 4, 1).name('Tebal Garis');
  block.add(slot.options.block, 'padding', 0, 48, 1).name('Jarak');

  const volume = gui.addFolder('Volume Suara', slot.options.volume);
  volume.add(slot.options.volume, 'background', 0, 1, 0.01).name('Musik Latar');
  volume.add(slot.options.volume, 'win', 0, 1, 0.01).name('Suara Menang');
  volume.add(slot.options.volume, 'spin', 0, 1, 0.01).name('Suara Putar');
  volume.onFinishChange(({ property }) => {
    if (slot.soundEffects[property]) {
      slot.soundEffects[property].setVolume(slot.options.volume[property]);
    }
    if (property === 'background') {
      slot.backgroundMusic.mainTrack.setVolume(slot.options.volume[property]);
    }
  });

  // Win Controller Folder
  const winControl = gui.addFolder('Pengendali Kemenangan (Edukasi)', slot.winController);
  
  // Add stats display first
  const winStats = {
    'Total Putaran': 0,
    'Total Menang': 0,
    'Persentase Aktual (%)': '0%',
  };

  const statsFolder = winControl.addFolder('Statistik');
  const totalSpinsController = statsFolder.add(winStats, 'Total Putaran').disable();
  const totalWinsController = statsFolder.add(winStats, 'Total Menang').disable();
  const actualPercentController = statsFolder.add(winStats, 'Persentase Aktual (%)').disable();

  function updateWinStats() {
    winStats['Total Putaran'] = slot.winController.totalSpins;
    winStats['Total Menang'] = slot.winController.totalWins;
    winStats['Persentase Aktual (%)'] =
      slot.winController.getActualWinPercentage().toFixed(2) + '%';
    
    // Update lil-gui controllers
    totalSpinsController.updateDisplay();
    totalWinsController.updateDisplay();
    actualPercentController.updateDisplay();
  }

  winControl
    .add(slot.winController, 'winPercentage', 0, 100, 1)
    .name('Persentase Menang (%)')
    .onChange((value) => {
      // Update display
      updateWinStats();
    });

  // Update stats setiap frame
  const updateStatsInterval = setInterval(() => {
    updateWinStats();
  }, 500);

  // Cleanup when page unloads
  window.addEventListener('beforeunload', () => {
    clearInterval(updateStatsInterval);
  });

  const actions = {
    Reset() {
      gui.reset();
      slot.reset();
    },
    'Reset Statistik Kemenangan'() {
      slot.winController.reset();
      updateWinStats();
    },
  };

  gui.add(actions, 'Reset').name('Atur Ulang');
  gui.add(actions, 'Reset Statistik Kemenangan').name('Reset Statistik Kemenangan');

  gui.onFinishChange(({ property }) => {
    if (slot.options.mode === ModeFixed) {
      fixed.show();
      if (property === 'mode') addFixedOptions();
      if (property === 'rows') addFixedOptions();
    } else {
      fixed.hide();
    }

    slot.reset();
  });

  function addFixedOptions() {
    for (let i = fixed.children.length; i < slot.options.reel.rows; i++) {
      fixed.add(slot.options.fixedSymbols, i, symbols);
    }
  }
};
