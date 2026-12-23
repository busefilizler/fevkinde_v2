// box: logonun görsel içindeki dolu alanı [x0, y0, x1, y1] (piksel), ink: doluluk oranı.
// Dosyalardaki kenar boşlukları farklı olduğu için logolar bu değerlerle eşit büyüklükte gösterilir.
// Yeni logo eklerken: dosyayı src/assets/logolar içine marka-adi-logo.webp adıyla koyun, boşluk yoksa box = [0, 0, genişlik, yükseklik].
const LOGOS = [
  { file: 'lotus-logo', name: 'Lotus', size: [109, 71], box: [6, 5, 109, 71], ink: 0.58 },
  { file: 'tabasco-logo', name: 'Tabasco', size: [110, 110], box: [5, 6, 104, 104], ink: 0.27 },
  { file: 'dfs-logo', name: 'DFS', size: [81, 77], box: [0, 0, 79, 77], ink: 0.61 },
  {
    file: 'hepsiburada-logo',
    name: 'Hepsiburada',
    size: [214, 46],
    box: [5, 5, 209, 40],
    ink: 0.46
  },
  { file: 'unigra-logo', name: 'Unigra', size: [78, 86], box: [5, 4, 72, 81], ink: 0.69 },
  { file: 'eat-real-logo', name: 'Eat Real', size: [110, 77], box: [3, 11, 107, 65], ink: 0.53 },
  { file: 'familia-logo', name: 'Familia', size: [130, 53], box: [2, 7, 128, 46], ink: 0.83 },
  { file: 'hepsipay-logo', name: 'Hepsipay', size: [161, 46], box: [4, 8, 156, 42], ink: 0.44 },
  { file: 'st-dalfour-logo', name: 'St Dalfour', size: [144, 66], box: [0, 7, 144, 60], ink: 0.66 },
  { file: 'amora-logo', name: 'Amora', size: [124, 57], box: [6, 6, 118, 51], ink: 0.66 },
  { file: 'pinar-logo', name: 'Pınar', size: [110, 68], box: [9, 6, 101, 62], ink: 0.42 },
  { file: 'castello-logo', name: 'Castello', size: [140, 57], box: [4, 5, 135, 53], ink: 0.38 },
  { file: 'kikkoman-logo', name: 'Kikkoman', size: [150, 83], box: [9, 5, 142, 72], ink: 0.34 },
  { file: 'toffifee-logo', name: 'Toffifee', size: [127, 52], box: [1, 5, 125, 43], ink: 0.28 },
  { file: 'odeal-logo', name: 'Ödeal', size: [110, 41], box: [5, 6, 106, 36], ink: 0.57 },
  { file: 'lurpak-logo', name: 'Lurpak', size: [144, 56], box: [8, 7, 136, 48], ink: 0.29 },
  { file: 'reeses-logo', name: "Reese's", size: [122, 56], box: [6, 7, 117, 48], ink: 0.66 },
  { file: 'mission-logo', name: 'Mission', size: [98, 69], box: [1, 2, 98, 68], ink: 0.58 },
  {
    file: 'costa-calida-logo',
    name: 'Costa Calida',
    size: [127, 75],
    box: [12, 2, 120, 69],
    ink: 0.54
  },
  { file: 'remia-logo', name: 'Remia', size: [92, 71], box: [4, 5, 89, 63], ink: 0.69 },
  { file: 'vegeta-logo', name: 'Vegeta', size: [108, 89], box: [3, 6, 102, 84], ink: 0.42 },
  { file: 'boost-logo', name: 'Boost', size: [126, 46], box: [10, 9, 120, 46], ink: 0.48 },
  { file: 'merci-logo', name: 'Merci', size: [133, 46], box: [7, 3, 132, 45], ink: 0.32 },
  { file: 'sun-g-logo', name: 'Sun-G', size: [88, 71], box: [0, 3, 88, 68], ink: 0.54 },
  { file: 'arla-logo', name: 'Arla', size: [98, 71], box: [3, 5, 90, 66], ink: 0.6 },
  { file: 'femfresh-logo', name: 'Femfresh', size: [127, 46], box: [5, 6, 121, 41], ink: 0.32 },
  { file: 'morando-logo', name: 'Morando', size: [167, 44], box: [6, 3, 162, 40], ink: 0.65 },
  { file: 'loacker-logo', name: 'Loacker', size: [95, 60], box: [2, 4, 91, 57], ink: 0.84 },
  { file: 'ecolife-logo', name: 'Ecolife', size: [133, 38], box: [3, 6, 129, 31], ink: 0.27 },
  {
    file: 'ritter-sport-logo',
    name: 'Ritter Sport',
    size: [78, 78],
    box: [2, 2, 75, 75],
    ink: 0.4
  },
  { file: 'hersheys-logo', name: "Hershey's", size: [120, 36], box: [4, 3, 118, 36], ink: 0.75 },
  { file: 'knoppers-logo', name: 'Knoppers', size: [137, 66], box: [4, 4, 132, 62], ink: 0.39 },
  { file: 'mic-mac-logo', name: 'Mic Mac', size: [89, 106], box: [1, 6, 88, 100], ink: 0.27 },
  {
    file: 'dr-beckmann-logo',
    name: 'Dr. Beckmann',
    size: [71, 71],
    box: [1, 18, 71, 53],
    ink: 0.83
  },
  { file: 'batiste-logo', name: 'Batiste', size: [130, 53], box: [5, 0, 125, 52], ink: 0.34 },
  { file: 'arm-hammer-logo', name: 'Arm & Hammer', size: [90, 80], box: [4, 0, 87, 80], ink: 0.56 },
  {
    file: 'optimum-nutrition-logo',
    name: 'Optimum Nutrition',
    size: [161, 39],
    box: [2, 3, 158, 37],
    ink: 0.54
  },
  { file: 'hepsiad-logo', name: 'hepsiAd', size: [150, 46], box: [5, 6, 145, 41], ink: 0.47 },
  { file: 'annas-logo', name: 'Annas', size: [103, 35], box: [0, 2, 103, 33], ink: 0.64 },
  { file: 'maille-logo', name: 'Maille', size: [101, 62], box: [3, 2, 95, 60], ink: 0.3 },
  { file: 'de-cecco-logo', name: 'De Cecco', size: [80, 65], box: [0, 0, 80, 62], ink: 0.88 },
  { file: 'lindt-logo', name: 'Lindt', size: [157, 65], box: [3, 2, 153, 60], ink: 0.26 },
  { file: 'hepsitech-logo', name: 'Hepsitech', size: [152, 35], box: [0, 2, 152, 34], ink: 0.46 },
  {
    file: 'hepsiburada-global-logo',
    name: 'Hepsiburada Global',
    size: [162, 46],
    box: [0, 0, 162, 46],
    ink: 0.37
  },
  { file: 'hepsijet-logo', name: 'hepsiJET', size: [71, 71], box: [0, 27, 70, 42], ink: 0.54 },
  { file: 'bubchen-logo', name: 'Bübchen', size: [71, 71], box: [0, 18, 71, 52], ink: 0.79 },
  { file: 'karel-logo', name: 'Karel', size: [71, 71], box: [4, 26, 70, 45], ink: 0.57 },
  { file: 'dogan-logo', name: 'Doğan', size: [71, 71], box: [0, 0, 71, 71], ink: 0.95 }
]

const files = import.meta.glob('@/assets/logolar/*-logo.webp', {
  eager: true,
  query: '?url',
  import: 'default'
})

// 160x100 birimlik hücrede her logoya yaklaşık aynı alanı verir.
const CELL = 160
const AREA = 5900
const MAX_WIDTH = 142
const MAX_HEIGHT = 92

export const logos = LOGOS.map(({ file, name, size: [w, h], box: [x0, y0, x1, y1], ink }) => {
  const boxWidth = x1 - x0
  const ratio = boxWidth / (y1 - y0)
  const area = AREA * Math.min(1.25, Math.max(0.85, (0.55 / ink) ** 0.3))
  const width = Math.min(Math.sqrt(area * ratio), MAX_WIDTH, MAX_HEIGHT * ratio)
  return {
    name,
    width: w,
    height: h,
    src: files[`/src/assets/logolar/${file}.webp`],
    style: {
      width: `${((((width / boxWidth) * w) / CELL) * 100).toFixed(1)}%`,
      transform: `translate(${((-(x0 + x1) / 2 / w) * 100).toFixed(1)}%, ${((-(y0 + y1) / 2 / h) * 100).toFixed(1)}%)`
    }
  }
})
