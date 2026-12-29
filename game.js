const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// HUD Elements
const novaCountEl = document.getElementById('nova-count');
const novaTotalEl = document.getElementById('nova-total');
const solarisCountEl = document.getElementById('solaris-count');
const solarisTotalEl = document.getElementById('solaris-total');
const lunarisCountEl = document.getElementById('lunaris-count');
const lunarisTotalEl = document.getElementById('lunaris-total');
const aetherCountEl = document.getElementById('aether-count');
const aetherTotalEl = document.getElementById('aether-total');
const chronosCountEl = document.getElementById('chronos-count');
const chronosTotalEl = document.getElementById('chronos-total');
const eclipseCountEl = document.getElementById('eclipse-count');
const eclipseTotalEl = document.getElementById('eclipse-total');
const auroraCountEl = document.getElementById('aurora-count');
const auroraTotalEl = document.getElementById('aurora-total');
const nebulaCountEl = document.getElementById('nebula-count');
const nebulaTotalEl = document.getElementById('nebula-total');
const orionCountEl = document.getElementById('orion-count');
const orionTotalEl = document.getElementById('orion-total');
const dracoCountEl = document.getElementById('draco-count');
const dracoTotalEl = document.getElementById('draco-total');
const phoenixCountEl = document.getElementById('phoenix-count');
const phoenixTotalEl = document.getElementById('phoenix-total');
const crystalCountEl = document.getElementById('crystal-count');
const crystalTotalEl = document.getElementById('crystal-total');
const celestiaCountEl = document.getElementById('celestia-count');
const celestiaTotalEl = document.getElementById('celestia-total');
const infinityCountEl = document.getElementById('infinity-count');
const infinityTotalEl = document.getElementById('infinity-total');
const phantomCountEl = document.getElementById('phantom-count');
const phantomTotalEl = document.getElementById('phantom-total');
const stardustCountEl = document.getElementById('stardust-count');
const stardustTotalEl = document.getElementById('stardust-total');
const galaxyCountEl = document.getElementById('galaxy-count');
const galaxyTotalEl = document.getElementById('galaxy-total');
const eternityCountEl = document.getElementById('eternity-count');
const eternityTotalEl = document.getElementById('eternity-total');
const solsticeCountEl = document.getElementById('solstice-count');
const solsticeTotalEl = document.getElementById('solstice-total');
const zenithCountEl = document.getElementById('zenith-count');
const zenithTotalEl = document.getElementById('zenith-total');
const vertexCountEl = document.getElementById('vertex-count');
const vertexTotalEl = document.getElementById('vertex-total');
const titanCountEl = document.getElementById('titan-count');
const titanTotalEl = document.getElementById('titan-total');
const mirageCountEl = document.getElementById('mirage-count');
const mirageTotalEl = document.getElementById('mirage-total');
const abstraclesCountEl = document.getElementById('abstracles-count');
const abstraclesTotalEl = document.getElementById('abstracles-total');
const destinyCountEl = document.getElementById('destiny-count');
const destinyTotalEl = document.getElementById('destiny-total');
const victoryOverlay = document.getElementById('victory-overlay');
const btnVictoryClose = document.getElementById('btn-victory-close');
const activationCountEl = document.getElementById('activation-count');
const laneDotEl = document.getElementById('lane-dot');
const laneTextEl = document.getElementById('lane-text');
const sliderLeft = document.getElementById('slider-left');
const sliderRight = document.getElementById('slider-right');
const angleLeftVal = document.getElementById('angle-left-val');
const angleRightVal = document.getElementById('angle-right-val');
const alignmentFill = document.getElementById('alignment-fill');
const alignmentLabel = document.getElementById('alignment-label');
const btnChamber1 = document.getElementById('btn-chamber-1');
const btnChamber2 = document.getElementById('btn-chamber-2');
const btnChamber3 = document.getElementById('btn-chamber-3');
const btnChamber4 = document.getElementById('btn-chamber-4');
const btnChamber5 = document.getElementById('btn-chamber-5');
const btnChamber6 = document.getElementById('btn-chamber-6');
const btnChamber7 = document.getElementById('btn-chamber-7');
const btnChamber8 = document.getElementById('btn-chamber-8');
const btnChamber9 = document.getElementById('btn-chamber-9');
const btnChamber10 = document.getElementById('btn-chamber-10');
const btnChamber11 = document.getElementById('btn-chamber-11');
const btnChamber12 = document.getElementById('btn-chamber-12');
const btnChamber13 = document.getElementById('btn-chamber-13');
const btnChamber14 = document.getElementById('btn-chamber-14');
const btnChamber15 = document.getElementById('btn-chamber-15');
const btnChamber16 = document.getElementById('btn-chamber-16');
const btnChamber17 = document.getElementById('btn-chamber-17');
const btnChamber18 = document.getElementById('btn-chamber-18');
const btnChamber19 = document.getElementById('btn-chamber-19');
const btnChamber20 = document.getElementById('btn-chamber-20');
const btnChamber21 = document.getElementById('btn-chamber-21');
const btnChamber22 = document.getElementById('btn-chamber-22');
const btnChamber23 = document.getElementById('btn-chamber-23');
const btnChamber24 = document.getElementById('btn-chamber-24');
const btnChamber25 = document.getElementById('btn-chamber-25');
const btnResetSave = document.getElementById('btn-reset-save');
const escapementHud = document.getElementById('escapement-hud');
const btnPalletEntry = document.getElementById('btn-pallet-entry');
const btnPalletExit = document.getElementById('btn-pallet-exit');
const btnPalletBEntry = document.getElementById('btn-pallet-b-entry');
const btnPalletBExit = document.getElementById('btn-pallet-b-exit');
const escapementStatus = document.getElementById('escapement-status');

const SAVE_KEY = 'horology_sextant_save_v1';

// Chamber Configurations
const CHAMBERS = {
  1: {
    name: 'Pocketwatch Chamber',
    cx: 480,
    cy: 290,
    radius: 230,
    chasmLeft: 435,
    chasmRight: 525,
    laneTop: 255,
    laneBottom: 325,
    startX: 330,
    startY: 290,
    targetLeft: 15,
    targetRight: -15,
    tolerance: 4,
    obstacles: [],
  },
  2: {
    name: 'Shifting Shoal Chamber',
    cx: 480,
    cy: 290,
    radius: 230,
    chasmLeft: 415,
    chasmRight: 545,
    laneTop: 255,
    laneBottom: 325,
    startX: 315,
    startY: 290,
    targetLeft: 22,
    targetRight: -18,
    tolerance: 4,
    obstacles: [
      { baseX: 375, baseY: 290, dx: 0, dy: 95, speed: 1.8, phase: 0, radius: 16, x: 375, y: 290 },
      { baseX: 480, baseY: 290, dx: 0, dy: 115, speed: 2.3, phase: 1.7, radius: 18, x: 480, y: 290 },
      { baseX: 585, baseY: 290, dx: 0, dy: 95, speed: 2.0, phase: 3.1, radius: 16, x: 585, y: 290 },
    ],
  },
  3: {
    name: 'Escapement Chamber',
    cx: 480,
    cy: 290,
    radius: 230,
    chasmLeft: 425,
    chasmRight: 535,
    laneTop: 255,
    laneBottom: 325,
    startX: 320,
    startY: 290,
    targetLeft: 10,
    targetRight: -10,
    tolerance: 4,
    obstacles: [],
  },
  4: {
    name: 'Conveyor Chamber',
    cx: 480,
    cy: 290,
    radius: 230,
    chasmLeft: 435,
    chasmRight: 525,
    laneTop: 255,
    laneBottom: 325,
    startX: 320,
    startY: 290,
    targetLeft: 18,
    targetRight: -12,
    tolerance: 4,
    obstacles: [],
    conveyors: [
      { x: 310, y: 205, w: 340, h: 42, dir: 1, speed: 65 },
      { x: 310, y: 333, w: 340, h: 42, dir: -1, speed: 65 },
    ],
  },
  5: {
    name: 'Spring Chamber',
    cx: 480,
    cy: 290,
    radius: 230,
    chasmLeft: 430,
    chasmRight: 530,
    laneTop: 255,
    laneBottom: 325,
    startX: 315,
    startY: 290,
    targetLeft: 14,
    targetRight: -20,
    tolerance: 4,
    obstacles: [
      { baseX: 380, baseY: 290, dx: 0, dy: 90, speed: 2.1, phase: 0.4, radius: 15, x: 380, y: 290 },
      { baseX: 580, baseY: 290, dx: 0, dy: 90, speed: 2.4, phase: 2.0, radius: 15, x: 580, y: 290 },
    ],
    coils: [
      { x: 365, y: 220, radius: 36, slipSpeed: 85 },
      { x: 595, y: 360, radius: 36, slipSpeed: -85 },
    ],
  },
  6: {
    name: 'Eclipse Chamber',
    cx: 480,
    cy: 290,
    radius: 230,
    chasmLeft: 425,
    chasmRight: 535,
    laneTop: 255,
    laneBottom: 325,
    startX: 315,
    startY: 290,
    targetLeft: 25,
    targetRight: -25,
    tolerance: 2,
    obstacles: [],
  },
  7: {
    name: 'Rotating Gear Chamber',
    cx: 480,
    cy: 290,
    radius: 230,
    chasmLeft: 430,
    chasmRight: 530,
    laneTop: 255,
    laneBottom: 325,
    startX: 315,
    startY: 290,
    targetLeft: 12,
    targetRight: -16,
    tolerance: 4,
    obstacles: [],
    gearPlatforms: [
      { hubX: 360, hubY: 290, orbitR: 55, radius: 28, speed: 1.1, phase: 0, x: 360, y: 290, prevX: 360, prevY: 290 },
      { hubX: 600, hubY: 290, orbitR: 55, radius: 28, speed: -1.1, phase: Math.PI, x: 600, y: 290, prevX: 600, prevY: 290 },
    ],
  },
  8: {
    name: 'Dynamic Shoals Chamber',
    cx: 480,
    cy: 290,
    radius: 230,
    chasmLeft: 420,
    chasmRight: 540,
    laneTop: 255,
    laneBottom: 325,
    startX: 315,
    startY: 290,
    targetLeft: -10,
    targetRight: 20,
    tolerance: 4,
    timedDuration: 6.0,
    obstacles: [
      { baseX: 375, baseY: 290, dx: 0, dy: 105, speed: 2.2, phase: 0, radius: 16, x: 375, y: 290 },
      { baseX: 480, baseY: 290, dx: 35, dy: 95, speed: 2.6, phase: 1.5, radius: 17, x: 480, y: 290 },
      { baseX: 585, baseY: 290, dx: 0, dy: 105, speed: 2.2, phase: 3.1, radius: 16, x: 585, y: 290 },
    ],
  },
  9: {
    name: 'Dual Pallet Chamber',
    cx: 480,
    cy: 290,
    radius: 230,
    chasmLeft: 425,
    chasmRight: 535,
    laneTop: 255,
    laneBottom: 325,
    startX: 315,
    startY: 290,
    targetLeft: 16,
    targetRight: -14,
    tolerance: 3,
    obstacles: [],
  },
  10: {
    name: 'Conveyor Maze Chamber',
    cx: 480,
    cy: 290,
    radius: 230,
    chasmLeft: 435,
    chasmRight: 525,
    laneTop: 255,
    laneBottom: 325,
    startX: 315,
    startY: 290,
    targetLeft: 20,
    targetRight: -15,
    tolerance: 4,
    obstacles: [],
    conveyors: [
      { x: 300, y: 175, w: 360, h: 36, dir: 1, speed: 70 },
      { x: 300, y: 225, w: 120, h: 36, dir: -1, speed: 60 },
      { x: 540, y: 225, w: 120, h: 36, dir: 1, speed: 60 },
      { x: 300, y: 365, w: 360, h: 36, dir: -1, speed: 70 },
    ],
  },
  11: {
    name: 'Twin Escapement Chamber',
    cx: 480,
    cy: 290,
    radius: 230,
    chasmLeft: 425,
    chasmRight: 535,
    laneTop: 255,
    laneBottom: 325,
    startX: 315,
    startY: 290,
    targetLeft: 15,
    targetRight: -15,
    tolerance: 4,
    obstacles: [],
  },
  12: {
    name: 'Spring Labyrinth',
    cx: 480,
    cy: 290,
    radius: 230,
    chasmLeft: 425,
    chasmRight: 535,
    laneTop: 255,
    laneBottom: 325,
    startX: 310,
    startY: 290,
    targetLeft: 18,
    targetRight: -18,
    tolerance: 3,
    obstacles: [
      { baseX: 375, baseY: 290, dx: 0, dy: 95, speed: 2.3, phase: 0, radius: 15, x: 375, y: 290 },
      { baseX: 480, baseY: 290, dx: 25, dy: 95, speed: 2.5, phase: 1.4, radius: 15, x: 480, y: 290 },
      { baseX: 585, baseY: 290, dx: 0, dy: 95, speed: 2.3, phase: 2.8, radius: 15, x: 585, y: 290 },
    ],
    coils: [
      { x: 355, y: 205, radius: 34, slipSpeed: 90 },
      { x: 355, y: 375, radius: 34, slipSpeed: -90 },
      { x: 605, y: 205, radius: 34, slipSpeed: -90 },
      { x: 605, y: 375, radius: 34, slipSpeed: 90 },
    ],
  },
  13: {
    name: 'Triple Sextant Trial',
    cx: 480,
    cy: 290,
    radius: 230,
    chasmLeft: 425,
    chasmRight: 535,
    laneTop: 255,
    laneBottom: 325,
    startX: 315,
    startY: 290,
    targetLeft: 20,
    targetRight: -20,
    tolerance: 3,
    obstacles: [],
    conveyors: [
      { x: 305, y: 200, w: 350, h: 38, dir: 1, speed: 68 },
      { x: 305, y: 342, w: 350, h: 38, dir: -1, speed: 68 },
    ],
  },
  14: {
    name: 'Narrow Passage',
    cx: 480,
    cy: 290,
    radius: 230,
    chasmLeft: 410,
    chasmRight: 550,
    laneTop: 272,
    laneBottom: 308,
    startX: 310,
    startY: 290,
    targetLeft: -15,
    targetRight: 15,
    tolerance: 2,
    obstacles: [
      { baseX: 430, baseY: 215, dx: 45, dy: 0, speed: 2.0, phase: 0, radius: 15, x: 430, y: 215 },
      { baseX: 530, baseY: 365, dx: 45, dy: 0, speed: 2.0, phase: Math.PI, radius: 15, x: 530, y: 365 },
      { baseX: 370, baseY: 290, dx: 0, dy: 85, speed: 2.4, phase: 0.8, radius: 14, x: 370, y: 290 },
      { baseX: 590, baseY: 290, dx: 0, dy: 85, speed: 2.4, phase: 2.4, radius: 14, x: 590, y: 290 },
    ],
  },
  15: {
    name: 'Mechanical Observatory',
    cx: 480,
    cy: 290,
    radius: 230,
    chasmLeft: 425,
    chasmRight: 535,
    laneTop: 255,
    laneBottom: 325,
    startX: 315,
    startY: 290,
    targetLeft: 12,
    targetRight: -12,
    tolerance: 3,
    obstacles: [],
    gearPlatforms: [
      { hubX: 355, hubY: 290, orbitR: 50, radius: 28, speed: 1.2, phase: 0, x: 355, y: 290, prevX: 355, prevY: 290 },
      { hubX: 605, hubY: 290, orbitR: 50, radius: 28, speed: -1.2, phase: Math.PI, x: 605, y: 290, prevX: 605, prevY: 290 },
    ],
  },
  16: {
    name: 'Stardust Labyrinth',
    cx: 480,
    cy: 290,
    radius: 230,
    chasmLeft: 425,
    chasmRight: 535,
    laneTop: 255,
    laneBottom: 325,
    startX: 310,
    startY: 290,
    targetLeft: 16,
    targetRight: -16,
    tolerance: 3,
    obstacles: [
      { baseX: 375, baseY: 290, dx: 0, dy: 95, speed: 2.5, phase: 0, radius: 15, x: 375, y: 290 },
      { baseX: 480, baseY: 290, dx: 25, dy: 95, speed: 2.7, phase: 1.5, radius: 15, x: 480, y: 290 },
      { baseX: 585, baseY: 290, dx: 0, dy: 95, speed: 2.5, phase: 3.0, radius: 15, x: 585, y: 290 },
    ],
    coils: [
      { x: 350, y: 200, radius: 34, slipSpeed: 95 },
      { x: 350, y: 380, radius: 34, slipSpeed: -95 },
      { x: 610, y: 200, radius: 34, slipSpeed: -95 },
      { x: 610, y: 380, radius: 34, slipSpeed: 95 },
    ],
  },
  17: {
    name: 'Twin Conveyor',
    cx: 480,
    cy: 290,
    radius: 230,
    chasmLeft: 430,
    chasmRight: 530,
    laneTop: 255,
    laneBottom: 325,
    startX: 315,
    startY: 290,
    targetLeft: 14,
    targetRight: -14,
    tolerance: 4,
    obstacles: [],
    conveyors: [
      { x: 300, y: 195, w: 360, h: 42, dir: 1, speed: 75 },
      { x: 300, y: 343, w: 360, h: 42, dir: -1, speed: 75 },
    ],
  },
  18: {
    name: 'Eternity Chamber',
    cx: 480,
    cy: 290,
    radius: 230,
    chasmLeft: 420,
    chasmRight: 540,
    laneTop: 255,
    laneBottom: 325,
    startX: 310,
    startY: 290,
    targetLeft: 20,
    targetRight: -20,
    tolerance: 2,
    obstacles: [
      { baseX: 375, baseY: 290, dx: 0, dy: 95, speed: 2.3, phase: 0, radius: 15, x: 375, y: 290 },
      { baseX: 585, baseY: 290, dx: 0, dy: 95, speed: 2.3, phase: Math.PI, radius: 15, x: 585, y: 290 },
    ],
    conveyors: [
      { x: 305, y: 190, w: 350, h: 38, dir: 1, speed: 72 },
      { x: 305, y: 352, w: 350, h: 38, dir: -1, speed: 72 },
    ],
  },
  19: {
    name: 'Astral Nexus',
    cx: 480,
    cy: 290,
    radius: 230,
    chasmLeft: 420,
    chasmRight: 540,
    laneTop: 255,
    laneBottom: 325,
    startX: 310,
    startY: 290,
    targetLeft: 15,
    targetRight: -15,
    tolerance: 2,
    obstacles: [
      { baseX: 480, baseY: 290, dx: 30, dy: 95, speed: 2.5, phase: 0.7, radius: 15, x: 480, y: 290 },
    ],
    gearPlatforms: [
      { hubX: 355, hubY: 290, orbitR: 50, radius: 28, speed: 1.3, phase: 0, x: 355, y: 290, prevX: 355, prevY: 290 },
      { hubX: 605, hubY: 290, orbitR: 50, radius: 28, speed: -1.3, phase: Math.PI, x: 605, y: 290, prevX: 605, prevY: 290 },
    ],
  },
  20: {
    name: 'Grand Horology',
    cx: 480,
    cy: 290,
    radius: 230,
    chasmLeft: 420,
    chasmRight: 540,
    laneTop: 255,
    laneBottom: 325,
    startX: 310,
    startY: 290,
    targetLeft: 22,
    targetRight: -22,
    tolerance: 2,
    obstacles: [
      { baseX: 375, baseY: 290, dx: 0, dy: 95, speed: 2.6, phase: 0, radius: 15, x: 375, y: 290 },
      { baseX: 585, baseY: 290, dx: 0, dy: 95, speed: 2.6, phase: Math.PI, radius: 15, x: 585, y: 290 },
    ],
    conveyors: [
      { x: 305, y: 190, w: 350, h: 38, dir: 1, speed: 75 },
      { x: 305, y: 352, w: 350, h: 38, dir: -1, speed: 75 },
    ],
    coils: [
      { x: 350, y: 290, radius: 32, slipSpeed: 90 },
      { x: 610, y: 290, radius: 32, slipSpeed: -90 },
    ],
  },
  21: {
    name: 'Continuous Passage',
    cx: 480,
    cy: 290,
    radius: 230,
    chasmLeft: 425,
    chasmRight: 535,
    laneTop: 255,
    laneBottom: 325,
    startX: 310,
    startY: 290,
    targetLeft: 18,
    targetRight: -18,
    tolerance: 3,
    obstacles: [],
    gearPlatforms: [
      { hubX: 355, hubY: 290, orbitR: 52, radius: 28, speed: 1.4, phase: 0, x: 355, y: 290, prevX: 355, prevY: 290 },
      { hubX: 605, hubY: 290, orbitR: 52, radius: 28, speed: -1.4, phase: Math.PI, x: 605, y: 290, prevX: 605, prevY: 290 },
    ],
  },
  22: {
    name: 'Guardian Chamber',
    cx: 480,
    cy: 290,
    radius: 230,
    chasmLeft: 420,
    chasmRight: 540,
    laneTop: 255,
    laneBottom: 325,
    startX: 310,
    startY: 290,
    targetLeft: 14,
    targetRight: -14,
    tolerance: 3,
    obstacles: [
      { baseX: 375, baseY: 290, dx: 0, dy: 95, speed: 2.4, phase: 0, radius: 16, x: 375, y: 290 },
      { baseX: 480, baseY: 290, dx: 30, dy: 95, speed: 2.8, phase: 1.5, radius: 17, x: 480, y: 290 },
      { baseX: 585, baseY: 290, dx: 0, dy: 95, speed: 2.4, phase: 3.0, radius: 16, x: 585, y: 290 },
    ],
  },
  23: {
    name: 'Final Navigation',
    cx: 480,
    cy: 290,
    radius: 230,
    chasmLeft: 420,
    chasmRight: 540,
    laneTop: 255,
    laneBottom: 325,
    startX: 310,
    startY: 290,
    targetLeft: 20,
    targetRight: -20,
    tolerance: 2,
    obstacles: [
      { baseX: 375, baseY: 290, dx: 0, dy: 95, speed: 2.5, phase: 0, radius: 15, x: 375, y: 290 },
      { baseX: 585, baseY: 290, dx: 0, dy: 95, speed: 2.5, phase: Math.PI, radius: 15, x: 585, y: 290 },
    ],
    conveyors: [
      { x: 305, y: 190, w: 350, h: 38, dir: 1, speed: 75 },
      { x: 305, y: 352, w: 350, h: 38, dir: -1, speed: 75 },
    ],
    coils: [
      { x: 350, y: 290, radius: 32, slipSpeed: 90 },
      { x: 610, y: 290, radius: 32, slipSpeed: -90 },
    ],
  },
  24: {
    name: 'Master Clock',
    cx: 480,
    cy: 290,
    radius: 230,
    chasmLeft: 420,
    chasmRight: 540,
    laneTop: 255,
    laneBottom: 325,
    startX: 310,
    startY: 290,
    targetLeft: 24,
    targetRight: -24,
    tolerance: 2,
    obstacles: [
      { baseX: 375, baseY: 290, dx: 0, dy: 95, speed: 2.7, phase: 0, radius: 15, x: 375, y: 290 },
      { baseX: 480, baseY: 290, dx: 30, dy: 95, speed: 2.9, phase: 1.5, radius: 16, x: 480, y: 290 },
      { baseX: 585, baseY: 290, dx: 0, dy: 95, speed: 2.7, phase: 3.0, radius: 15, x: 585, y: 290 },
    ],
    conveyors: [
      { x: 305, y: 190, w: 350, h: 38, dir: 1, speed: 80 },
      { x: 305, y: 352, w: 350, h: 38, dir: -1, speed: 80 },
    ],
    coils: [
      { x: 350, y: 290, radius: 32, slipSpeed: 95 },
      { x: 610, y: 290, radius: 32, slipSpeed: -95 },
    ],
  },
  25: {
    name: 'Legendary Horology',
    cx: 480,
    cy: 290,
    radius: 230,
    chasmLeft: 420,
    chasmRight: 540,
    laneTop: 255,
    laneBottom: 325,
    startX: 310,
    startY: 290,
    targetLeft: 25,
    targetRight: -25,
    tolerance: 2,
    obstacles: [
      { baseX: 375, baseY: 290, dx: 0, dy: 95, speed: 2.8, phase: 0, radius: 15, x: 375, y: 290 },
      { baseX: 480, baseY: 290, dx: 30, dy: 95, speed: 3.0, phase: 1.5, radius: 16, x: 480, y: 290 },
      { baseX: 585, baseY: 290, dx: 0, dy: 95, speed: 2.8, phase: 3.0, radius: 15, x: 585, y: 290 },
    ],
    conveyors: [
      { x: 305, y: 190, w: 350, h: 38, dir: 1, speed: 82 },
      { x: 305, y: 352, w: 350, h: 38, dir: -1, speed: 82 },
    ],
    coils: [
      { x: 350, y: 290, radius: 32, slipSpeed: 95 },
      { x: 610, y: 290, radius: 32, slipSpeed: -95 },
    ],
    gearPlatforms: [
      { hubX: 355, hubY: 290, orbitR: 50, radius: 26, speed: 1.4, phase: 0, x: 355, y: 290, prevX: 355, prevY: 290 },
      { hubX: 605, hubY: 290, orbitR: 50, radius: 26, speed: -1.4, phase: Math.PI, x: 605, y: 290, prevX: 605, prevY: 290 },
    ],
  },
};

let timedLaneRemaining = 0;
let dualPalletStep = 0; // 0: need Entry, 1: need Exit, 2: primed
let twinEscA = null; // 'entry' | 'exit' | null
let twinEscB = null; // 'entry' | 'exit' | null
let tripleTrialCount = 0;

let sextantActivations = 0;

// Escapement State (Chamber 3)
const escapement = {
  activePallet: null, // 'entry' | 'exit' | null
  wheelAngle: 0,
  routeUnlocked: false,
};

let currentChamberId = 1;
let CHAMBER = CHAMBERS[currentChamberId];

// Sextant State (Two-Side Nod Mechanism)
const sextant = {
  leftAngle: -25,
  rightAngle: 30,
  aligned: false,
  alignmentPct: 0,
};

// Player State
const player = {
  x: CHAMBER.startX,
  y: CHAMBER.startY,
  radius: 13,
  speed: 210,
  hitFlash: 0,
  facingX: 1,
  facingY: 0,
};

// Collectibles (persisted via localStorage)
const collectibles = [
  { id: 'nova-1', type: 'nova', chamber: 1, x: 330, y: 190, collected: false, pulse: 0 },
  { id: 'nova-2', type: 'nova', chamber: 1, x: 480, y: 290, collected: false, pulse: 1.5 },
  { id: 'nova-3', type: 'nova', chamber: 1, x: 630, y: 290, collected: false, pulse: 3.0 },
  { id: 'solaris-1', type: 'solaris', chamber: 2, x: 480, y: 290, collected: false, pulse: 0.5 },
  { id: 'solaris-2', type: 'solaris', chamber: 2, x: 645, y: 290, collected: false, pulse: 2.2 },
  { id: 'lunaris-1', type: 'lunaris', chamber: 3, x: 480, y: 290, collected: false, pulse: 1.0 },
  { id: 'lunaris-2', type: 'lunaris', chamber: 3, x: 640, y: 290, collected: false, pulse: 2.6 },
  { id: 'aether-1', type: 'aether', chamber: 4, x: 625, y: 226, collected: false, pulse: 0.8 },
  { id: 'aether-2', type: 'aether', chamber: 4, x: 625, y: 354, collected: false, pulse: 2.1 },
  { id: 'chronos-1', type: 'chronos', chamber: 5, x: 480, y: 290, collected: false, pulse: 0.4 },
  { id: 'chronos-2', type: 'chronos', chamber: 5, x: 640, y: 290, collected: false, pulse: 1.9 },
  { id: 'eclipse-1', type: 'eclipse', chamber: 6, x: 480, y: 290, collected: false, pulse: 0.6 },
  { id: 'eclipse-2', type: 'eclipse', chamber: 6, x: 645, y: 290, collected: false, pulse: 2.3 },
  { id: 'aurora-1', type: 'aurora', chamber: 7, x: 480, y: 290, collected: false, pulse: 0.9 },
  { id: 'aurora-2', type: 'aurora', chamber: 7, x: 635, y: 290, collected: false, pulse: 2.4 },
  { id: 'nebula-1', type: 'nebula', chamber: 8, x: 480, y: 290, collected: false, pulse: 0.5 },
  { id: 'nebula-2', type: 'nebula', chamber: 8, x: 640, y: 290, collected: false, pulse: 2.0 },
  { id: 'orion-1', type: 'orion', chamber: 9, x: 480, y: 290, collected: false, pulse: 0.7 },
  { id: 'orion-2', type: 'orion', chamber: 9, x: 640, y: 290, collected: false, pulse: 2.2 },
  { id: 'draco-1', type: 'draco', chamber: 10, x: 630, y: 193, collected: false, pulse: 0.6 },
  { id: 'draco-2', type: 'draco', chamber: 10, x: 630, y: 383, collected: false, pulse: 2.1 },
  { id: 'phoenix-1', type: 'phoenix', chamber: 11, x: 480, y: 290, collected: false, pulse: 0.5 },
  { id: 'phoenix-2', type: 'phoenix', chamber: 11, x: 640, y: 290, collected: false, pulse: 2.0 },
  { id: 'crystal-1', type: 'crystal', chamber: 12, x: 480, y: 290, collected: false, pulse: 0.7 },
  { id: 'crystal-2', type: 'crystal', chamber: 12, x: 645, y: 290, collected: false, pulse: 2.2 },
  { id: 'celestia-1', type: 'celestia', chamber: 13, x: 635, y: 219, collected: false, pulse: 0.8 },
  { id: 'celestia-2', type: 'celestia', chamber: 13, x: 635, y: 361, collected: false, pulse: 2.3 },
  { id: 'infinity-1', type: 'infinity', chamber: 14, x: 480, y: 290, collected: false, pulse: 0.6 },
  { id: 'infinity-2', type: 'infinity', chamber: 14, x: 645, y: 290, collected: false, pulse: 2.1 },
  { id: 'phantom-1', type: 'phantom', chamber: 15, x: 480, y: 290, collected: false, pulse: 0.7 },
  { id: 'phantom-2', type: 'phantom', chamber: 15, x: 645, y: 290, collected: false, pulse: 2.2 },
  { id: 'stardust-1', type: 'stardust', chamber: 16, x: 480, y: 290, collected: false, pulse: 0.6 },
  { id: 'stardust-2', type: 'stardust', chamber: 16, x: 645, y: 290, collected: false, pulse: 2.0 },
  { id: 'galaxy-1', type: 'galaxy', chamber: 17, x: 635, y: 216, collected: false, pulse: 0.5 },
  { id: 'galaxy-2', type: 'galaxy', chamber: 17, x: 635, y: 364, collected: false, pulse: 2.1 },
  { id: 'eternity-1', type: 'eternity', chamber: 18, x: 635, y: 209, collected: false, pulse: 0.7 },
  { id: 'eternity-2', type: 'eternity', chamber: 18, x: 635, y: 371, collected: false, pulse: 2.2 },
  { id: 'solstice-1', type: 'solstice', chamber: 19, x: 480, y: 290, collected: false, pulse: 0.5 },
  { id: 'solstice-2', type: 'solstice', chamber: 19, x: 645, y: 290, collected: false, pulse: 2.0 },
  { id: 'zenith-1', type: 'zenith', chamber: 20, x: 635, y: 209, collected: false, pulse: 0.8 },
  { id: 'zenith-2', type: 'zenith', chamber: 20, x: 635, y: 371, collected: false, pulse: 2.4 },
  { id: 'vertex-1', type: 'vertex', chamber: 21, x: 480, y: 290, collected: false, pulse: 0.6 },
  { id: 'vertex-2', type: 'vertex', chamber: 21, x: 645, y: 290, collected: false, pulse: 2.1 },
  { id: 'titan-1', type: 'titan', chamber: 22, x: 480, y: 290, collected: false, pulse: 0.7 },
  { id: 'titan-2', type: 'titan', chamber: 22, x: 645, y: 290, collected: false, pulse: 2.2 },
  { id: 'mirage-1', type: 'mirage', chamber: 23, x: 635, y: 209, collected: false, pulse: 0.6 },
  { id: 'mirage-2', type: 'mirage', chamber: 23, x: 635, y: 371, collected: false, pulse: 2.1 },
  { id: 'abstracles-1', type: 'abstracles', chamber: 24, x: 635, y: 209, collected: false, pulse: 0.8 },
  { id: 'abstracles-2', type: 'abstracles', chamber: 24, x: 635, y: 371, collected: false, pulse: 2.3 },
  { id: 'destiny-1', type: 'destiny', chamber: 25, x: 480, y: 290, collected: false, pulse: 0.6 },
  { id: 'destiny-2', type: 'destiny', chamber: 25, x: 635, y: 209, collected: false, pulse: 2.2 },
];

function loadProgress() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (Array.isArray(data.collectedIds)) {
      for (const item of collectibles) {
        item.collected = data.collectedIds.includes(item.id);
      }
    }
  } catch {
    // Ignore malformed storage
  }
}

function saveProgress() {
  try {
    const collectedIds = collectibles.filter((c) => c.collected).map((c) => c.id);
    localStorage.setItem(SAVE_KEY, JSON.stringify({ collectedIds }));
  } catch {
    // Ignore storage quota errors
  }
}

function updateCounters() {
  const novas = collectibles.filter((c) => c.type === 'nova');
  const solaris = collectibles.filter((c) => c.type === 'solaris');
  const lunaris = collectibles.filter((c) => c.type === 'lunaris');
  const aether = collectibles.filter((c) => c.type === 'aether');
  const chronos = collectibles.filter((c) => c.type === 'chronos');
  const eclipse = collectibles.filter((c) => c.type === 'eclipse');
  const aurora = collectibles.filter((c) => c.type === 'aurora');
  const nebula = collectibles.filter((c) => c.type === 'nebula');
  const orion = collectibles.filter((c) => c.type === 'orion');
  const draco = collectibles.filter((c) => c.type === 'draco');
  const phoenix = collectibles.filter((c) => c.type === 'phoenix');
  const crystal = collectibles.filter((c) => c.type === 'crystal');
  const celestia = collectibles.filter((c) => c.type === 'celestia');
  const infinity = collectibles.filter((c) => c.type === 'infinity');
  const phantom = collectibles.filter((c) => c.type === 'phantom');
  const stardust = collectibles.filter((c) => c.type === 'stardust');
  const galaxy = collectibles.filter((c) => c.type === 'galaxy');
  const eternity = collectibles.filter((c) => c.type === 'eternity');
  const solstice = collectibles.filter((c) => c.type === 'solstice');
  const zenith = collectibles.filter((c) => c.type === 'zenith');
  const vertex = collectibles.filter((c) => c.type === 'vertex');
  const titan = collectibles.filter((c) => c.type === 'titan');
  const mirage = collectibles.filter((c) => c.type === 'mirage');
  const abstracles = collectibles.filter((c) => c.type === 'abstracles');
  const destiny = collectibles.filter((c) => c.type === 'destiny');
  novaCountEl.textContent = novas.filter((c) => c.collected).length;
  novaTotalEl.textContent = novas.length;
  solarisCountEl.textContent = solaris.filter((c) => c.collected).length;
  solarisTotalEl.textContent = solaris.length;
  lunarisCountEl.textContent = lunaris.filter((c) => c.collected).length;
  lunarisTotalEl.textContent = lunaris.length;
  aetherCountEl.textContent = aether.filter((c) => c.collected).length;
  aetherTotalEl.textContent = aether.length;
  chronosCountEl.textContent = chronos.filter((c) => c.collected).length;
  chronosTotalEl.textContent = chronos.length;
  eclipseCountEl.textContent = eclipse.filter((c) => c.collected).length;
  eclipseTotalEl.textContent = eclipse.length;
  auroraCountEl.textContent = aurora.filter((c) => c.collected).length;
  auroraTotalEl.textContent = aurora.length;
  nebulaCountEl.textContent = nebula.filter((c) => c.collected).length;
  nebulaTotalEl.textContent = nebula.length;
  orionCountEl.textContent = orion.filter((c) => c.collected).length;
  orionTotalEl.textContent = orion.length;
  dracoCountEl.textContent = draco.filter((c) => c.collected).length;
  dracoTotalEl.textContent = draco.length;
  phoenixCountEl.textContent = phoenix.filter((c) => c.collected).length;
  phoenixTotalEl.textContent = phoenix.length;
  crystalCountEl.textContent = crystal.filter((c) => c.collected).length;
  crystalTotalEl.textContent = crystal.length;
  celestiaCountEl.textContent = celestia.filter((c) => c.collected).length;
  celestiaTotalEl.textContent = celestia.length;
  infinityCountEl.textContent = infinity.filter((c) => c.collected).length;
  infinityTotalEl.textContent = infinity.length;
  phantomCountEl.textContent = phantom.filter((c) => c.collected).length;
  phantomTotalEl.textContent = phantom.length;
  stardustCountEl.textContent = stardust.filter((c) => c.collected).length;
  stardustTotalEl.textContent = stardust.length;
  galaxyCountEl.textContent = galaxy.filter((c) => c.collected).length;
  galaxyTotalEl.textContent = galaxy.length;
  eternityCountEl.textContent = eternity.filter((c) => c.collected).length;
  eternityTotalEl.textContent = eternity.length;
  solsticeCountEl.textContent = solstice.filter((c) => c.collected).length;
  solsticeTotalEl.textContent = solstice.length;
  zenithCountEl.textContent = zenith.filter((c) => c.collected).length;
  zenithTotalEl.textContent = zenith.length;
  vertexCountEl.textContent = vertex.filter((c) => c.collected).length;
  vertexTotalEl.textContent = vertex.length;
  titanCountEl.textContent = titan.filter((c) => c.collected).length;
  titanTotalEl.textContent = titan.length;
  mirageCountEl.textContent = mirage.filter((c) => c.collected).length;
  mirageTotalEl.textContent = mirage.length;
  abstraclesCountEl.textContent = abstracles.filter((c) => c.collected).length;
  abstraclesTotalEl.textContent = abstracles.length;
  destinyCountEl.textContent = destiny.filter((c) => c.collected).length;
  destinyTotalEl.textContent = destiny.length;
}

loadProgress();
updateCounters();

// Particles
const particles = [];

// Input State
const keys = {};
window.addEventListener('keydown', (e) => {
  keys[e.key.toLowerCase()] = true;
});
window.addEventListener('keyup', (e) => {
  keys[e.key.toLowerCase()] = false;
});

// Chamber Switching
function switchChamber(id) {
  currentChamberId = id;
  CHAMBER = CHAMBERS[id];
  player.x = CHAMBER.startX;
  player.y = CHAMBER.startY;
  player.hitFlash = 0;

  sextant.leftAngle = -25;
  sextant.rightAngle = 30;
  sliderLeft.value = sextant.leftAngle;
  sliderRight.value = sextant.rightAngle;

  btnChamber1.classList.toggle('active', id === 1);
  btnChamber2.classList.toggle('active', id === 2);
  btnChamber3.classList.toggle('active', id === 3);
  btnChamber4.classList.toggle('active', id === 4);
  btnChamber5.classList.toggle('active', id === 5);
  btnChamber6.classList.toggle('active', id === 6);
  btnChamber7.classList.toggle('active', id === 7);
  btnChamber8.classList.toggle('active', id === 8);
  btnChamber9.classList.toggle('active', id === 9);
  btnChamber10.classList.toggle('active', id === 10);
  btnChamber11.classList.toggle('active', id === 11);
  btnChamber12.classList.toggle('active', id === 12);
  btnChamber13.classList.toggle('active', id === 13);
  btnChamber14.classList.toggle('active', id === 14);
  btnChamber15.classList.toggle('active', id === 15);
  btnChamber16.classList.toggle('active', id === 16);
  btnChamber17.classList.toggle('active', id === 17);
  btnChamber18.classList.toggle('active', id === 18);
  btnChamber19.classList.toggle('active', id === 19);
  btnChamber20.classList.toggle('active', id === 20);
  btnChamber21.classList.toggle('active', id === 21);
  btnChamber22.classList.toggle('active', id === 22);
  btnChamber23.classList.toggle('active', id === 23);
  btnChamber24.classList.toggle('active', id === 24);
  btnChamber25.classList.toggle('active', id === 25);
  timedLaneRemaining = 0;
  dualPalletStep = 0;
  twinEscA = null;
  twinEscB = null;
  tripleTrialCount = 0;
  escapementHud.classList.toggle('hidden', id !== 3 && id !== 9 && id !== 11 && id !== 16 && id !== 22 && id !== 24 && id !== 25);
  btnPalletBEntry.classList.toggle('hidden', id !== 11);
  btnPalletBExit.classList.toggle('hidden', id !== 11);
}

btnVictoryClose.addEventListener('click', () => {
  victoryOverlay.classList.add('hidden');
});

btnChamber1.addEventListener('click', () => switchChamber(1));
btnChamber2.addEventListener('click', () => switchChamber(2));
btnChamber3.addEventListener('click', () => switchChamber(3));
btnChamber4.addEventListener('click', () => switchChamber(4));
btnChamber5.addEventListener('click', () => switchChamber(5));
btnChamber6.addEventListener('click', () => switchChamber(6));
btnChamber7.addEventListener('click', () => switchChamber(7));
btnChamber8.addEventListener('click', () => switchChamber(8));
btnChamber9.addEventListener('click', () => switchChamber(9));
btnChamber10.addEventListener('click', () => switchChamber(10));
btnChamber11.addEventListener('click', () => switchChamber(11));
btnChamber12.addEventListener('click', () => switchChamber(12));
btnChamber13.addEventListener('click', () => switchChamber(13));
btnChamber14.addEventListener('click', () => switchChamber(14));
btnChamber15.addEventListener('click', () => switchChamber(15));
btnChamber16.addEventListener('click', () => switchChamber(16));
btnChamber17.addEventListener('click', () => switchChamber(17));
btnChamber18.addEventListener('click', () => switchChamber(18));
btnChamber19.addEventListener('click', () => switchChamber(19));
btnChamber20.addEventListener('click', () => switchChamber(20));
btnChamber21.addEventListener('click', () => switchChamber(21));
btnChamber22.addEventListener('click', () => switchChamber(22));
btnChamber23.addEventListener('click', () => switchChamber(23));
btnChamber24.addEventListener('click', () => switchChamber(24));
btnChamber25.addEventListener('click', () => switchChamber(25));

function setTwinPallet(which, pallet) {
  if (which === 'A') {
    twinEscA = pallet;
    btnPalletEntry.classList.toggle('active', pallet === 'entry');
    btnPalletExit.classList.toggle('active', pallet === 'exit');
  } else {
    twinEscB = pallet;
    btnPalletBEntry.classList.toggle('active', pallet === 'entry');
    btnPalletBExit.classList.toggle('active', pallet === 'exit');
  }
  if (twinEscA === 'exit' && twinEscB === 'exit') {
    escapementStatus.textContent = 'TWIN ESCAPEMENTS SYNCHRONIZED — SEA LANE UNLOCKED';
    escapementStatus.style.color = '#2ec4b6';
    spawnParticles(CHAMBER.cx, CHAMBER.cy, '#ff5400', 24);
  } else {
    escapementStatus.textContent = `SYNC BOTH EXITS (A: ${twinEscA || '-'} | B: ${twinEscB || '-'})`;
    escapementStatus.style.color = '#ffd166';
  }
}

function setPallet(pallet) {
  if (currentChamberId === 11) {
    setTwinPallet('A', pallet);
    return;
  }
  escapement.activePallet = pallet;
  btnPalletEntry.classList.toggle('active', pallet === 'entry');
  btnPalletExit.classList.toggle('active', pallet === 'exit');

  if (currentChamberId === 9 || currentChamberId === 16 || currentChamberId === 22 || currentChamberId === 24 || currentChamberId === 25) {
    if (pallet === 'entry') {
      dualPalletStep = 1;
      escapementStatus.textContent = 'STEP 1/2: ENTRY ENGAGED — NOW PRESS EXIT [2]';
      escapementStatus.style.color = '#ffd166';
    } else if (pallet === 'exit' && dualPalletStep >= 1) {
      dualPalletStep = 2;
      escapementStatus.textContent = 'DUAL PALLET PRIMED — ALIGN MIRRORS TO UNLOCK';
      escapementStatus.style.color = '#2ec4b6';
      spawnParticles(CHAMBER.cx, CHAMBER.cy, '#ffd166', 20);
    } else if (item.type === 'draco') {
      ctx.shadowColor = '#52b788';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#52b788';
      ctx.beginPath();
      ctx.moveTo(0, -13);
      ctx.lineTo(11, -3);
      ctx.lineTo(7, 12);
      ctx.lineTo(-7, 12);
      ctx.lineTo(-11, -3);
      ctx.closePath();
      ctx.fill();
    } else if (item.type === 'phoenix') {
      ctx.shadowColor = '#ff5400';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#ff5400';
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(10, 4);
      ctx.lineTo(0, 12);
      ctx.lineTo(-10, 4);
      ctx.closePath();
      ctx.fill();
    } else if (item.type === 'crystal') {
      ctx.shadowColor = '#90e0ef';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#90e0ef';
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(9, 0);
      ctx.lineTo(0, 14);
      ctx.lineTo(-9, 0);
      ctx.closePath();
      ctx.fill();
    } else if (item.type === 'celestia') {
      ctx.shadowColor = '#fff3b0';
      ctx.shadowBlur = 20;
      ctx.fillStyle = '#fff3b0';
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + clockTime * 1.2;
        const r = i % 2 === 0 ? 14 : 5;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
    } else if (item.type === 'infinity') {
      ctx.shadowColor = '#72efdd';
      ctx.shadowBlur = 18;
      ctx.strokeStyle = '#72efdd';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(-6, 0, 5.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(6, 0, 5.5, 0, Math.PI * 2);
      ctx.stroke();
    } else if (item.type === 'phantom') {
      ctx.shadowColor = '#e0aaff';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#e0aaff';
      ctx.beginPath();
      ctx.arc(0, -2, 10, Math.PI, 0);
      ctx.lineTo(10, 10);
      ctx.lineTo(4, 6);
      ctx.lineTo(0, 10);
      ctx.lineTo(-4, 6);
      ctx.lineTo(-10, 10);
      ctx.closePath();
      ctx.fill();
    } else if (item.type === 'stardust') {
      ctx.shadowColor = '#ffe66d';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#ffe66d';
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2 + clockTime * 2;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * 6, Math.sin(a) * 6, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (item.type === 'galaxy') {
      ctx.shadowColor = '#b5179e';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#b5179e';
      ctx.beginPath();
      ctx.arc(0, 0, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#7209b7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, 15, 5, clockTime * 1.5, 0, Math.PI * 2);
      ctx.stroke();
    } else if (item.type === 'eternity') {
      ctx.shadowColor = '#ffd166';
      ctx.shadowBlur = 20;
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#fff3b0';
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (item.type === 'solstice') {
      ctx.shadowColor = '#ff9f1c';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#ff9f1c';
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.fill();
    } else if (item.type === 'zenith') {
      ctx.shadowColor = '#00f5d4';
      ctx.shadowBlur = 22;
      ctx.fillStyle = '#00f5d4';
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(12, 0);
      ctx.lineTo(0, 14);
      ctx.lineTo(-12, 0);
      ctx.closePath();
      ctx.fill();
    } else if (item.type === 'vertex') {
      ctx.shadowColor = '#48cae4';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#48cae4';
      ctx.beginPath();
      ctx.moveTo(0, -13);
      ctx.lineTo(12, 10);
      ctx.lineTo(-12, 10);
      ctx.closePath();
      ctx.fill();
    } else if (item.type === 'titan') {
      ctx.shadowColor = '#ffb703';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#ffb703';
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const px = Math.cos(a) * 12;
        const py = Math.sin(a) * 12;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    } else if (item.type === 'mirage') {
      ctx.shadowColor = '#64dfdf';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#64dfdf';
      ctx.beginPath();
      ctx.moveTo(0, -13);
      ctx.lineTo(11, 0);
      ctx.lineTo(0, 13);
      ctx.lineTo(-11, 0);
      ctx.closePath();
      ctx.fill();
    } else if (item.type === 'abstracles') {
      ctx.shadowColor = '#ffbe0b';
      ctx.shadowBlur = 22;
      ctx.fillStyle = '#ffbe0b';
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + clockTime * 1.5;
        const r = i % 2 === 0 ? 14 : 6;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
    } else if (item.type === 'destiny') {
      ctx.shadowColor = '#ff006e';
      ctx.shadowBlur = 22;
      ctx.fillStyle = '#ff006e';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5 + clockTime * 1.4;
        const r = i % 2 === 0 ? 15 : 6;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
    } else {
      dualPalletStep = 0;
      escapementStatus.textContent = 'SEQUENCE RESET — PRESS ENTRY [1] FIRST';
      escapementStatus.style.color = '#e63946';
    }
    return;
  }

  escapement.routeUnlocked = pallet === 'exit';
  if (escapement.routeUnlocked) {
    escapementStatus.textContent = 'EXIT PALLET ENGAGED — ROUTE UNLOCKED';
    escapementStatus.style.color = '#2ec4b6';
    spawnParticles(CHAMBER.cx, CHAMBER.cy, '#a8dadc', 22);
  } else {
    escapementStatus.textContent = 'ENTRY PALLET STALLED — TRY EXIT PALLET [2]';
    escapementStatus.style.color = '#e63946';
  }
}

btnPalletEntry.addEventListener('click', () => setPallet('entry'));
btnPalletExit.addEventListener('click', () => setPallet('exit'));
btnPalletBEntry.addEventListener('click', () => setTwinPallet('B', 'entry'));
btnPalletBExit.addEventListener('click', () => setTwinPallet('B', 'exit'));
window.addEventListener('keydown', (e) => {
  if (currentChamberId === 3 || currentChamberId === 9 || currentChamberId === 11 || currentChamberId === 16 || currentChamberId === 22 || currentChamberId === 24 || currentChamberId === 25) {
    if (e.key === '1') setPallet('entry');
    if (e.key === '2') setPallet('exit');
  }
  if (currentChamberId === 11) {
    if (e.key === '3') setTwinPallet('B', 'entry');
    if (e.key === '4') setTwinPallet('B', 'exit');
  }
});

btnResetSave.addEventListener('click', () => {
  localStorage.removeItem(SAVE_KEY);
  for (const item of collectibles) item.collected = false;
  updateCounters();
  switchChamber(currentChamberId);
});

// HUD Slider & Button Listeners
sliderLeft.addEventListener('input', (e) => {
  sextant.leftAngle = Number(e.target.value);
});
sliderRight.addEventListener('input', (e) => {
  sextant.rightAngle = Number(e.target.value);
});
document.getElementById('left-dec').addEventListener('click', () => adjustMirror('left', -2));
document.getElementById('left-inc').addEventListener('click', () => adjustMirror('left', 2));
document.getElementById('right-dec').addEventListener('click', () => adjustMirror('right', -2));
document.getElementById('right-inc').addEventListener('click', () => adjustMirror('right', 2));

function adjustMirror(side, delta) {
  if (side === 'left') {
    sextant.leftAngle = Math.max(-60, Math.min(60, sextant.leftAngle + delta));
    sliderLeft.value = sextant.leftAngle;
  } else {
    sextant.rightAngle = Math.max(-60, Math.min(60, sextant.rightAngle + delta));
    sliderRight.value = sextant.rightAngle;
  }
}

function spawnParticles(x, y, color, count = 18) {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
    const speed = 50 + Math.random() * 110;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1.0,
      color,
      size: 2 + Math.random() * 3,
    });
  }
}

function isRouteOpen() {
  if (currentChamberId === 3) return escapement.routeUnlocked;
  if (currentChamberId === 9 || currentChamberId === 16 || currentChamberId === 22 || currentChamberId === 24 || currentChamberId === 25) return dualPalletStep === 2 && sextant.aligned;
  if (currentChamberId === 11) return twinEscA === 'exit' && twinEscB === 'exit';
  if (currentChamberId === 13) return tripleTrialCount >= 3;
  if (CHAMBER.timedDuration) return timedLaneRemaining > 0;
  return sextant.aligned;
}

function isInsideSafeLane(x, y) {
  return (
    isRouteOpen() &&
    x >= CHAMBER.chasmLeft - 4 &&
    x <= CHAMBER.chasmRight + 4 &&
    y >= CHAMBER.laneTop &&
    y <= CHAMBER.laneBottom
  );
}

function isWalkable(nx, ny) {
  const dx = nx - CHAMBER.cx;
  const dy = ny - CHAMBER.cy;
  if (Math.hypot(dx, dy) > CHAMBER.radius - player.radius - 6) {
    return false;
  }

  const inChasmX = nx + player.radius > CHAMBER.chasmLeft && nx - player.radius < CHAMBER.chasmRight;
  if (inChasmX) {
    const inLaneY = ny - player.radius >= CHAMBER.laneTop && ny + player.radius <= CHAMBER.laneBottom;
    if (!isRouteOpen() || !inLaneY) {
      return false;
    }
  }
  return true;
}

let lastTime = performance.now();
let clockTime = 0;

function update(dt) {
  clockTime += dt;
  if (player.hitFlash > 0) player.hitFlash = Math.max(0, player.hitFlash - dt * 2.5);

  // Sextant keyboard controls
  const nodSpeed = 45 * dt;
  if (keys['q']) adjustMirror('left', -nodSpeed);
  if (keys['e']) adjustMirror('left', nodSpeed);
  if (keys['z']) adjustMirror('right', -nodSpeed);
  if (keys['c']) adjustMirror('right', nodSpeed);

  // Update Sextant Alignment
  const errLeft = Math.abs(sextant.leftAngle - CHAMBER.targetLeft);
  const errRight = Math.abs(sextant.rightAngle - CHAMBER.targetRight);
  const totalErr = errLeft + errRight;
  sextant.alignmentPct = Math.max(0, Math.min(100, 100 - (totalErr / 60) * 100));

  const wasAligned = sextant.aligned;
  sextant.aligned = errLeft <= CHAMBER.tolerance && errRight <= CHAMBER.tolerance;

  if (sextant.aligned && !wasAligned) {
    spawnParticles(CHAMBER.cx, CHAMBER.cy, '#2ec4b6', 24);
    if (CHAMBER.timedDuration) {
      timedLaneRemaining = CHAMBER.timedDuration;
    }
    if (currentChamberId === 13) {
      tripleTrialCount++;
    }
    sextantActivations++;
    activationCountEl.textContent = sextantActivations;
    if (sextantActivations % 3 === 0) {
      for (const key of Object.keys(CHAMBERS)) {
        if (CHAMBERS[key].conveyors) {
          for (const conv of CHAMBERS[key].conveyors) {
            conv.dir *= -1;
          }
        }
      }
      spawnParticles(CHAMBER.cx, CHAMBER.cy, '#c77dff', 28);
    }
  }

  // Sync HUD
  angleLeftVal.textContent = `${Math.round(sextant.leftAngle)}°`;
  angleRightVal.textContent = `${Math.round(sextant.rightAngle)}°`;
  alignmentFill.style.width = `${sextant.alignmentPct}%`;

  if (timedLaneRemaining > 0) {
    timedLaneRemaining = Math.max(0, timedLaneRemaining - dt);
  }

  if (isRouteOpen()) {
    laneDotEl.classList.add('aligned');
    laneTextEl.textContent = CHAMBER.timedDuration
      ? `TIMED LANE: ${timedLaneRemaining.toFixed(1)}s`
      : 'SAFE SEA LANE: ACTIVE';
    alignmentLabel.textContent = 'HORIZON ALIGNED';
    alignmentLabel.style.color = '#2ec4b6';
  } else {
    laneDotEl.classList.remove('aligned');
    laneTextEl.textContent = 'SEA LANE: UNALIGNED';
    alignmentLabel.textContent = `ALIGN HORIZON MIRRORS (${Math.round(sextant.alignmentPct)}%)`;
    alignmentLabel.style.color = '#a89878';
  }

  // Player Movement
  let mx = 0;
  let my = 0;
  if (keys['w'] || keys['arrowup']) my -= 1;
  if (keys['s'] || keys['arrowdown']) my += 1;
  if (keys['a'] || keys['arrowleft']) mx -= 1;
  if (keys['d'] || keys['arrowright']) mx += 1;

  if (mx !== 0 || my !== 0) {
    const len = Math.hypot(mx, my);
    mx /= len;
    my /= len;
    player.facingX = mx;
    player.facingY = my;

    const nextX = player.x + mx * player.speed * dt;
    const nextY = player.y + my * player.speed * dt;

    if (isWalkable(nextX, player.y)) player.x = nextX;
    if (isWalkable(player.x, nextY)) player.y = nextY;
  }

  // Conveyor Moving Platforms (Chamber 4)
  if (CHAMBER.conveyors) {
    for (const conv of CHAMBER.conveyors) {
      if (
        player.x >= conv.x &&
        player.x <= conv.x + conv.w &&
        player.y >= conv.y &&
        player.y <= conv.y + conv.h
      ) {
        const pushX = player.x + conv.dir * conv.speed * dt;
        if (isWalkable(pushX, player.y)) player.x = pushX;
      }
    }
  }

  // Interconnected Rotating Gear Platforms (Chamber 7)
  if (CHAMBER.gearPlatforms) {
    for (const gp of CHAMBER.gearPlatforms) {
      gp.prevX = gp.x;
      gp.prevY = gp.y;
      const angle = clockTime * gp.speed + gp.phase;
      gp.x = gp.hubX + Math.cos(angle) * gp.orbitR;
      gp.y = gp.hubY + Math.sin(angle) * gp.orbitR;

      const dist = Math.hypot(player.x - gp.x, player.y - gp.y);
      if (dist <= gp.radius + player.radius * 0.5) {
        const dx = gp.x - gp.prevX;
        const dy = gp.y - gp.prevY;
        if (isWalkable(player.x + dx, player.y)) player.x += dx;
        if (isWalkable(player.x, player.y + dy)) player.y += dy;
      }
    }
  }

  // Slipping Mainspring Coils (Chamber 5)
  if (CHAMBER.coils) {
    for (const coil of CHAMBER.coils) {
      const dist = Math.hypot(player.x - coil.x, player.y - coil.y);
      if (dist < coil.radius + player.radius) {
        const slipX = player.x + coil.slipSpeed * dt;
        const slipY = player.y + Math.sin(clockTime * 4) * 45 * dt;
        if (isWalkable(slipX, player.y)) player.x = slipX;
        if (isWalkable(player.x, slipY)) player.y = slipY;
      }
    }
  }

  // Moving Obstacles & Collision Detection (Shifting Shoal Chamber)
  for (const obs of CHAMBER.obstacles) {
    obs.x = obs.baseX + Math.sin(clockTime * obs.speed + obs.phase) * obs.dx;
    obs.y = obs.baseY + Math.sin(clockTime * obs.speed + obs.phase) * obs.dy;

    const dist = Math.hypot(player.x - obs.x, player.y - obs.y);
    if (dist < player.radius + obs.radius && !isInsideSafeLane(player.x, player.y)) {
      spawnParticles(player.x, player.y, '#e63946', 16);
      player.x = CHAMBER.startX;
      player.y = CHAMBER.startY;
      player.hitFlash = 1.0;
    }
  }

  // Collectible Pickup & Save Progress
  for (const item of collectibles) {
    if (item.chamber !== currentChamberId) continue;
    item.pulse += dt * 3;
    if (!item.collected) {
      const dist = Math.hypot(player.x - item.x, player.y - item.y);
      if (dist < player.radius + 14) {
        item.collected = true;
        updateCounters();
        saveProgress();
        spawnParticles(item.x, item.y, item.type === 'solaris' ? '#ff9f1c' : '#ffd166', 24);
        if (item.type === 'destiny') {
          const allDestiny = collectibles.filter((c) => c.type === 'destiny').every((c) => c.collected);
          if (allDestiny) {
            victoryOverlay.classList.remove('hidden');
            spawnParticles(CHAMBER.cx, CHAMBER.cy, '#ff006e', 40);
          }
        }
      }
    }
  }

  // Update Particles
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.life -= dt * 1.6;
    if (p.life <= 0) particles.splice(i, 1);
  }
}

function drawGear(x, y, radius, teeth, rotation, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < teeth * 2; i++) {
    const r = i % 2 === 0 ? radius : radius - 7;
    const a = (i * Math.PI) / teeth;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.45, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawChamber() {
  const { cx, cy, radius } = CHAMBER;

  // Outer Pocketwatch Crown
  ctx.fillStyle = '#8a6a3e';
  ctx.fillRect(cx - 16, cy - radius - 26, 32, 22);
  ctx.strokeStyle = '#d4a359';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy - radius - 34, 18, 0, Math.PI * 2);
  ctx.stroke();

  // Chamber Floor
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.clip();

  const grad = ctx.createRadialGradient(cx, cy, 20, cx, cy, radius);
  if (currentChamberId === 1) {
    grad.addColorStop(0, '#1c2233');
    grad.addColorStop(1, '#101420');
  } else {
    grad.addColorStop(0, '#13262f');
    grad.addColorStop(1, '#0b151c');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

  // Subtle Clockwork Gears
  drawGear(cx - 110, cy - 60, 65, 14, clockTime * 0.25, 'rgba(212, 163, 89, 0.12)');
  drawGear(cx + 115, cy + 55, 75, 16, -clockTime * 0.2, 'rgba(212, 163, 89, 0.12)');
  drawGear(cx, cy, 120, 24, clockTime * 0.08, 'rgba(212, 163, 89, 0.07)');

  // Astral Sea Chasm
  ctx.fillStyle = '#07090e';
  ctx.fillRect(CHAMBER.chasmLeft, cy - radius, CHAMBER.chasmRight - CHAMBER.chasmLeft, radius * 2);

  ctx.strokeStyle = 'rgba(230, 57, 70, 0.28)';
  ctx.lineWidth = 1.5;
  for (let y = cy - radius; y < cy + radius; y += 22) {
    const offset = Math.sin(clockTime * 2 + y * 0.05) * 6;
    ctx.beginPath();
    ctx.moveTo(CHAMBER.chasmLeft + 6, y + offset);
    ctx.lineTo(CHAMBER.chasmRight - 6, y - offset);
    ctx.stroke();
  }

  // Safe Sea Lane / Navigation Route
  if (isRouteOpen()) {
    const laneGrad = ctx.createLinearGradient(CHAMBER.chasmLeft, 0, CHAMBER.chasmRight, 0);
    laneGrad.addColorStop(0, 'rgba(46, 196, 182, 0.35)');
    laneGrad.addColorStop(0.5, 'rgba(46, 196, 182, 0.65)');
    laneGrad.addColorStop(1, 'rgba(46, 196, 182, 0.35)');
    ctx.fillStyle = laneGrad;
    ctx.fillRect(
      CHAMBER.chasmLeft - 4,
      CHAMBER.laneTop,
      CHAMBER.chasmRight - CHAMBER.chasmLeft + 8,
      CHAMBER.laneBottom - CHAMBER.laneTop
    );

    ctx.strokeStyle = '#2ec4b6';
    ctx.lineWidth = 2;
    ctx.strokeRect(
      CHAMBER.chasmLeft - 4,
      CHAMBER.laneTop,
      CHAMBER.chasmRight - CHAMBER.chasmLeft + 8,
      CHAMBER.laneBottom - CHAMBER.laneTop
    );
  }

  // Conveyor Moving Platforms (Chamber 4)
  if (CHAMBER.conveyors) {
    for (const conv of CHAMBER.conveyors) {
      ctx.save();
      ctx.fillStyle = 'rgba(199, 125, 255, 0.16)';
      ctx.strokeStyle = '#c77dff';
      ctx.lineWidth = 2;
      ctx.fillRect(conv.x, conv.y, conv.w, conv.h);
      ctx.strokeRect(conv.x, conv.y, conv.w, conv.h);

      // Animated direction chevrons
      const offset = ((clockTime * conv.speed * conv.dir) % 30 + 30) % 30;
      ctx.strokeStyle = 'rgba(199, 125, 255, 0.65)';
      ctx.lineWidth = 2;
      for (let x = conv.x + offset; x < conv.x + conv.w - 10; x += 30) {
        const cyMid = conv.y + conv.h / 2;
        ctx.beginPath();
        ctx.moveTo(x - 5 * conv.dir, cyMid - 7);
        ctx.lineTo(x + 5 * conv.dir, cyMid);
        ctx.lineTo(x - 5 * conv.dir, cyMid + 7);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // Interconnected Rotating Gear Platforms (Chamber 7)
  if (CHAMBER.gearPlatforms) {
    for (const gp of CHAMBER.gearPlatforms) {
      ctx.save();
      ctx.strokeStyle = 'rgba(128, 255, 219, 0.2)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(gp.hubX, gp.hubY, gp.orbitR, 0, Math.PI * 2);
      ctx.stroke();

      drawGear(gp.x, gp.y, gp.radius, 10, clockTime * gp.speed * 2, '#80ffdb');
      ctx.restore();
    }
  }

  // Slipping Mainspring Coils (Chamber 5)
  if (CHAMBER.coils) {
    for (const coil of CHAMBER.coils) {
      ctx.save();
      ctx.translate(coil.x, coil.y);
      ctx.strokeStyle = '#4cc9f0';
      ctx.lineWidth = 2;
      for (let r = 10; r <= coil.radius; r += 8) {
        ctx.beginPath();
        ctx.arc(0, 0, r, clockTime * 2, clockTime * 2 + Math.PI * 1.5);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // Moving Obstacles (Shifting Shoal)
  for (const obs of CHAMBER.obstacles) {
    ctx.save();
    ctx.translate(obs.x, obs.y);
    ctx.fillStyle = '#3a2229';
    ctx.strokeStyle = '#e63946';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, obs.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();

  // Brass Bezel
  ctx.strokeStyle = currentChamberId === 1 ? '#d4a359' : '#52b788';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();

  // Hour Ticks & Roman Numerals (2D Watch Face)
  const romans = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6 - Math.PI / 2;
    const x1 = cx + Math.cos(a) * (radius - 14);
    const y1 = cy + Math.sin(a) * (radius - 14);
    const x2 = cx + Math.cos(a) * (radius - 4);
    const y2 = cy + Math.sin(a) * (radius - 4);
    ctx.strokeStyle = '#d4a359';
    ctx.lineWidth = i % 3 === 0 ? 3 : 1.5;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    const rx = cx + Math.cos(a) * (radius - 26);
    const ry = cy + Math.sin(a) * (radius - 26);
    ctx.fillStyle = i + 1 === currentChamberId ? '#ffd166' : 'rgba(212, 163, 89, 0.55)';
    ctx.font = i + 1 === currentChamberId ? 'bold 12px Georgia, serif' : '10px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(romans[i], rx, ry);
  }

  // Chamber Level Title on Watch Face
  ctx.fillStyle = 'rgba(232, 220, 196, 0.7)';
  ctx.font = '600 12px Segoe UI';
  ctx.textAlign = 'center';
  ctx.fillText(`LEVEL ${currentChamberId}: ${CHAMBER.name.toUpperCase()}`, cx, cy - radius + 44);
}

function drawSextantMirrors() {
  const leftMirror = { x: 265, y: 120 };
  const rightMirror = { x: 695, y: 120 };

  const leftRad = (sextant.leftAngle * Math.PI) / 180;
  const rightRad = (sextant.rightAngle * Math.PI) / 180;

  const errL = (sextant.leftAngle - CHAMBER.targetLeft) * 0.03;
  const midX = rightMirror.x;
  const midY = rightMirror.y + Math.sin(errL) * 260;

  const errR = (sextant.rightAngle - CHAMBER.targetRight) * 0.03;
  const endX = CHAMBER.cx + Math.sin(errR + errL) * 180;
  const endY = CHAMBER.cy;

  ctx.save();
  ctx.strokeStyle = sextant.aligned ? 'rgba(46, 196, 182, 0.85)' : 'rgba(255, 209, 102, 0.55)';
  ctx.lineWidth = sextant.aligned ? 3 : 2;
  ctx.setLineDash(sextant.aligned ? [] : [6, 6]);
  ctx.beginPath();
  ctx.moveTo(leftMirror.x, leftMirror.y);
  ctx.lineTo(midX, midY);
  ctx.lineTo(endX, endY);
  ctx.stroke();
  ctx.restore();

  [
    { pos: leftMirror, rad: leftRad, label: 'INDEX' },
    { pos: rightMirror, rad: rightRad, label: 'HORIZON' },
  ].forEach(({ pos, rad, label }) => {
    ctx.save();
    ctx.translate(pos.x, pos.y);
    ctx.rotate(rad);
    ctx.fillStyle = '#2ec4b6';
    ctx.strokeStyle = '#e8dcc4';
    ctx.lineWidth = 2;
    ctx.fillRect(-20, -4, 40, 8);
    ctx.strokeRect(-20, -4, 40, 8);
    ctx.restore();

    ctx.fillStyle = '#a89878';
    ctx.font = '10px Segoe UI';
    ctx.textAlign = 'center';
    ctx.fillText(label, pos.x, pos.y - 16);
  });
}

function drawCollectibles() {
  for (const item of collectibles) {
    if (item.chamber !== currentChamberId || item.collected) continue;
    const scale = 1 + Math.sin(item.pulse) * 0.15;
    ctx.save();
    ctx.translate(item.x, item.y);
    ctx.scale(scale, scale);

    if (item.type === 'solaris') {
      ctx.shadowColor = '#ff9f1c';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#ff9f1c';
      ctx.beginPath();
      ctx.arc(0, 0, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 2;
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + clockTime * 0.8;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 11, Math.sin(a) * 11);
        ctx.lineTo(Math.cos(a) * 15, Math.sin(a) * 15);
        ctx.stroke();
      }
    } else if (item.type === 'lunaris') {
      ctx.shadowColor = '#a8dadc';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#a8dadc';
      ctx.beginPath();
      ctx.arc(0, 0, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0b151c';
      ctx.beginPath();
      ctx.arc(4, -3, 8, 0, Math.PI * 2);
      ctx.fill();
    } else if (item.type === 'aether') {
      ctx.shadowColor = '#c77dff';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#c77dff';
      ctx.beginPath();
      ctx.moveTo(0, -13);
      ctx.lineTo(10, 0);
      ctx.lineTo(0, 13);
      ctx.lineTo(-10, 0);
      ctx.closePath();
      ctx.fill();
    } else if (item.type === 'chronos') {
      ctx.shadowColor = '#4cc9f0';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#4cc9f0';
      ctx.beginPath();
      ctx.moveTo(-9, -11);
      ctx.lineTo(9, -11);
      ctx.lineTo(0, 0);
      ctx.lineTo(9, 11);
      ctx.lineTo(-9, 11);
      ctx.lineTo(0, 0);
      ctx.closePath();
      ctx.fill();
    } else if (item.type === 'eclipse') {
      ctx.shadowColor = '#f72585';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#f72585';
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#101420';
      ctx.beginPath();
      ctx.arc(3, 0, 8, 0, Math.PI * 2);
      ctx.fill();
    } else if (item.type === 'aurora') {
      ctx.shadowColor = '#80ffdb';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#80ffdb';
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 + clockTime;
        const r = i % 2 === 0 ? 13 : 6;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
    } else if (item.type === 'nebula') {
      ctx.shadowColor = '#ff6b6b';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#ff6b6b';
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 15, 6, clockTime * 2, 0, Math.PI * 2);
      ctx.stroke();
    } else if (item.type === 'orion') {
      ctx.shadowColor = '#ffd166';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#ffd166';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        const r = i % 2 === 0 ? 13 : 5;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
    } else if (item.type === 'draco') {
      ctx.shadowColor = '#52b788';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#52b788';
      ctx.beginPath();
      ctx.moveTo(0, -13);
      ctx.lineTo(11, -3);
      ctx.lineTo(7, 12);
      ctx.lineTo(-7, 12);
      ctx.lineTo(-11, -3);
      ctx.closePath();
      ctx.fill();
    } else if (item.type === 'phoenix') {
      ctx.shadowColor = '#ff5400';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#ff5400';
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(10, 4);
      ctx.lineTo(0, 12);
      ctx.lineTo(-10, 4);
      ctx.closePath();
      ctx.fill();
    } else if (item.type === 'crystal') {
      ctx.shadowColor = '#90e0ef';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#90e0ef';
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(9, 0);
      ctx.lineTo(0, 14);
      ctx.lineTo(-9, 0);
      ctx.closePath();
      ctx.fill();
    } else if (item.type === 'celestia') {
      ctx.shadowColor = '#fff3b0';
      ctx.shadowBlur = 20;
      ctx.fillStyle = '#fff3b0';
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + clockTime * 1.2;
        const r = i % 2 === 0 ? 14 : 5;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
    } else if (item.type === 'infinity') {
      ctx.shadowColor = '#72efdd';
      ctx.shadowBlur = 18;
      ctx.strokeStyle = '#72efdd';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(-6, 0, 5.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(6, 0, 5.5, 0, Math.PI * 2);
      ctx.stroke();
    } else if (item.type === 'phantom') {
      ctx.shadowColor = '#e0aaff';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#e0aaff';
      ctx.beginPath();
      ctx.arc(0, -2, 10, Math.PI, 0);
      ctx.lineTo(10, 10);
      ctx.lineTo(4, 6);
      ctx.lineTo(0, 10);
      ctx.lineTo(-4, 6);
      ctx.lineTo(-10, 10);
      ctx.closePath();
      ctx.fill();
    } else if (item.type === 'stardust') {
      ctx.shadowColor = '#ffe66d';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#ffe66d';
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2 + clockTime * 2;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * 6, Math.sin(a) * 6, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (item.type === 'galaxy') {
      ctx.shadowColor = '#b5179e';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#b5179e';
      ctx.beginPath();
      ctx.arc(0, 0, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#7209b7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, 15, 5, clockTime * 1.5, 0, Math.PI * 2);
      ctx.stroke();
    } else if (item.type === 'eternity') {
      ctx.shadowColor = '#ffd166';
      ctx.shadowBlur = 20;
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#fff3b0';
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (item.type === 'solstice') {
      ctx.shadowColor = '#ff9f1c';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#ff9f1c';
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.fill();
    } else if (item.type === 'zenith') {
      ctx.shadowColor = '#00f5d4';
      ctx.shadowBlur = 22;
      ctx.fillStyle = '#00f5d4';
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(12, 0);
      ctx.lineTo(0, 14);
      ctx.lineTo(-12, 0);
      ctx.closePath();
      ctx.fill();
    } else if (item.type === 'vertex') {
      ctx.shadowColor = '#48cae4';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#48cae4';
      ctx.beginPath();
      ctx.moveTo(0, -13);
      ctx.lineTo(12, 10);
      ctx.lineTo(-12, 10);
      ctx.closePath();
      ctx.fill();
    } else if (item.type === 'titan') {
      ctx.shadowColor = '#ffb703';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#ffb703';
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const px = Math.cos(a) * 12;
        const py = Math.sin(a) * 12;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    } else if (item.type === 'mirage') {
      ctx.shadowColor = '#64dfdf';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#64dfdf';
      ctx.beginPath();
      ctx.moveTo(0, -13);
      ctx.lineTo(11, 0);
      ctx.lineTo(0, 13);
      ctx.lineTo(-11, 0);
      ctx.closePath();
      ctx.fill();
    } else if (item.type === 'abstracles') {
      ctx.shadowColor = '#ffbe0b';
      ctx.shadowBlur = 22;
      ctx.fillStyle = '#ffbe0b';
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + clockTime * 1.5;
        const r = i % 2 === 0 ? 14 : 6;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
    } else if (item.type === 'destiny') {
      ctx.shadowColor = '#ff006e';
      ctx.shadowBlur = 22;
      ctx.fillStyle = '#ff006e';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5 + clockTime * 1.4;
        const r = i % 2 === 0 ? 15 : 6;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.shadowColor = '#ffd166';
      ctx.shadowBlur = 16;
      ctx.fillStyle = '#ffd166';
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? 12 : 4;
        const a = (i * Math.PI) / 4;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
}

function drawPlayer() {
  ctx.save();
  ctx.translate(player.x, player.y);
  ctx.shadowColor = player.hitFlash > 0 ? '#e63946' : '#64dfdf';
  ctx.shadowBlur = 12;
  ctx.fillStyle = player.hitFlash > 0 ? '#ffccd5' : '#e8dcc4';
  ctx.strokeStyle = player.hitFlash > 0 ? '#e63946' : '#2ec4b6';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, player.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Player Face (directional eyes)
  const lookX = player.facingX * 3.5;
  const lookY = player.facingY * 3.5;
  ctx.shadowBlur = 0;
  ctx.fillStyle = player.hitFlash > 0 ? '#e63946' : '#101420';
  ctx.beginPath();
  ctx.arc(lookX - 3.5, lookY - 1, 2, 0, Math.PI * 2);
  ctx.arc(lookX + 3.5, lookY - 1, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawParticles() {
  for (const p of particles) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function loop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  update(dt);

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawChamber();
  drawSextantMirrors();
  drawCollectibles();
  drawPlayer();
  drawParticles();

  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
